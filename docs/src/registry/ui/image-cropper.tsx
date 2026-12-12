import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react'
import Cropper, { type Area, type CropperProps } from 'react-easy-crop'
import { CheckIcon, UploadIcon, ZoomInIcon, ZoomOutIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'
import { Avatar } from '@/registry/ui/avatar'
import { Button } from '@/registry/ui/button'
import { Dialog, DialogContent } from '@/registry/ui/dialog'
import { Slider } from '@/registry/ui/slider'

// https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img#supported_image_formats
export const VALID_IMAGE_TYPES = [
  'image/apng',
  'image/avif',
  'image/gif',
  'image/jpeg',
  'image/png',
  'image/svg+xml',
  'image/webp'
]

/** Turns a cropped object URL back into a `File`, e.g. to append to a `FormData`. */
export async function getFileFromUrl (url: string, fileName = 'cropped.png'): Promise<File> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Failed to fetch resource: ${response.status} ${response.statusText}`)
  const blob = await response.blob()
  return new File([blob], fileName, { type: blob.type })
}

function loadImage (url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.addEventListener('load', () => resolve(image))
    image.addEventListener('error', reject)
    image.crossOrigin = 'anonymous'
    image.src = url
  })
}

/** Draws `pixelCrop` of `src` onto a canvas and returns it as a PNG object URL. */
async function getCroppedImage (src: string, pixelCrop: Area): Promise<string> {
  const image = await loadImage(src)
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Could not get a 2d canvas context')
  canvas.width = pixelCrop.width
  canvas.height = pixelCrop.height
  ctx.drawImage(image, pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height, 0, 0, pixelCrop.width, pixelCrop.height)
  return await new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) return reject(new Error('Canvas produced no image'))
      resolve(URL.createObjectURL(blob))
    }, 'image/png')
  })
}

type ImageCropperContextValue = {
  id: string
  src: string
  tempUrl?: string
  open: boolean
  zoom: number
  setZoom: (zoom: number) => void
  cropping: boolean
  onCropComplete: (area: Area, pixels: Area) => void
  onCrop: () => void
  onCancel: () => void
}

const ImageCropperContext = createContext<ImageCropperContextValue | null>(null)

function useImageCropperRoot () {
  const context = useContext(ImageCropperContext)
  if (!context) throw new Error('ImageCropper parts must be used within <ImageCropper>')
  return context
}

export type ImageCropperProps = Omit<React.ComponentProps<'input'>, 'type' | 'children' | 'src' | 'value'> & {
  /** Current image url; updated to the cropped result after each crop. */
  src?: string
  onSrcChange?: (src: string) => void
  onCropped?: (url: string) => void
  onUnsupportedFile?: (file: File) => void
  onCropError?: (error: unknown) => void
  children?: React.ReactNode
}

export function ImageCropper ({ id: idProp, src = '', onSrcChange, onCropped, onUnsupportedFile, onCropError, accept = 'image/*', children, className, ...props }: ImageCropperProps) {
  const generatedId = useId()
  const id = idProp ?? generatedId
  const [tempUrl, setTempUrl] = useState<string>()
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [cropping, setCropping] = useState(false)
  const pixelCrop = useRef<Area>(undefined)
  const croppedUrl = useRef<string>(undefined)
  const tempRef = useRef<string>(undefined)

  const replaceTempUrl = useCallback((url?: string) => {
    if (tempRef.current) URL.revokeObjectURL(tempRef.current)
    tempRef.current = url
    setTempUrl(url)
  }, [])

  // the last cropped url outlives us on purpose — `src` still points at it
  useEffect(() => () => {
    if (tempRef.current) URL.revokeObjectURL(tempRef.current)
  }, [])

  const onUpload = (file: File) => {
    if (!VALID_IMAGE_TYPES.includes(file.type)) {
      onUnsupportedFile?.(file)
      return
    }
    replaceTempUrl(URL.createObjectURL(file))
    setZoom(1)
    setOpen(true)
  }

  const onCancel = () => {
    setOpen(false)
    replaceTempUrl(undefined)
    pixelCrop.current = undefined
  }

  const onCrop = async () => {
    // a second click while the canvas is still drawing would crop the same file twice
    const source = tempRef.current
    if (cropping || !pixelCrop.current || !source) return
    setCropping(true)
    let url: string
    try {
      url = await getCroppedImage(source, pixelCrop.current)
    } catch (error) {
      onCropError?.(error)
      return
    } finally {
      setCropping(false)
    }
    // cancelled (or a new file picked) while the canvas was drawing — the result is stale
    if (tempRef.current !== source) {
      URL.revokeObjectURL(url)
      return
    }
    // the consumer owns the newest url through `src`; only the one it replaces is ours to free
    if (croppedUrl.current) URL.revokeObjectURL(croppedUrl.current)
    croppedUrl.current = url
    onSrcChange?.(url)
    replaceTempUrl(undefined)
    pixelCrop.current = undefined
    setOpen(false)
    onCropped?.(url)
  }

  return (
    <ImageCropperContext.Provider
      value={{
        id,
        src,
        tempUrl,
        open,
        zoom,
        setZoom,
        cropping,
        onCropComplete: (_area, pixels) => { pixelCrop.current = pixels },
        onCrop: () => { onCrop().catch(onCropError) },
        onCancel
      }}
    >
      {children}
      <input
        {...props}
        id={id}
        type='file'
        accept={accept}
        className={cn('lily-image-cropper-1 sr-only', className)}
        onChange={(e) => {
          const input = e.currentTarget
          const file = input.files?.[0]
          // clear so the same file can be picked again
          input.value = ''
          if (file) onUpload(file)
        }}
      />
    </ImageCropperContext.Provider>
  )
}

export function ImageCropperUploadTrigger ({ className, ...props }: React.ComponentProps<'label'>) {
  const root = useImageCropperRoot()
  return (
    <label
      htmlFor={root.id}
      data-slot='image-cropper-upload-trigger'
      className={cn('lily-image-cropper-upload-trigger-1 inline-block w-fit cursor-pointer', className)}
      {...props}
    />
  )
}

export function ImageCropperPreview ({ className, render, ...props }: Omit<React.ComponentProps<typeof Avatar>, 'src' | 'children'> & {
  /** Render your own preview from the current `src`. */
  render?: (state: { src: string }) => React.ReactNode
}) {
  const root = useImageCropperRoot()
  if (render) return <>{render({ src: root.src })}</>
  return (
    <Avatar
      src={root.src || undefined}
      alt=''
      data-slot='image-cropper-preview'
      className={cn('lily-image-cropper-preview-1 size-20 transition-opacity duration-150 hover:opacity-80', className)}
      {...props}
    />
  )
}

// shown when there is no image yet; place inside your own trigger if you need an upload icon
export function ImageCropperUploadIcon ({ className }: { className?: string }) {
  return (
    <>
      <UploadIcon className={cn('lily-image-cropper-preview-2 size-5', className)} aria-hidden='true' />
      <span className='lily-image-cropper-preview-3 sr-only'>Upload image</span>
    </>
  )
}

export function ImageCropperDialog ({ className, children, ...props }: Omit<React.ComponentProps<typeof DialogContent>, 'showCloseButton'>) {
  const root = useImageCropperRoot()
  return (
    <Dialog
      open={root.open}
      onOpenChange={(open) => {
        // dismissing via overlay or escape is a cancel
        if (!open) root.onCancel()
      }}
    >
      <DialogContent
        data-slot='image-cropper-dialog'
        showCloseButton={false}
        className={cn('lily-image-cropper-dialog-1 gap-4 p-4', className)}
        {...props}
      >
        {children}
      </DialogContent>
    </Dialog>
  )
}

export function ImageCropperCropper ({ cropShape = 'round', aspect = 1, showGrid = false, className, ...props }: Partial<Omit<CropperProps, 'image' | 'onCropComplete' | 'zoom' | 'crop' | 'onCropChange' | 'onZoomChange'>> & { className?: string }) {
  const root = useImageCropperRoot()
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  return (
    // react-easy-crop fills its nearest positioned ancestor
    <div data-slot='image-cropper-cropper' className={cn('lily-image-cropper-cropper-1 relative h-72 w-full overflow-hidden rounded-2xl bg-(--text)/5', className)}>
      {root.tempUrl && (
        <Cropper
          image={root.tempUrl}
          crop={crop}
          zoom={root.zoom}
          onCropChange={setCrop}
          onZoomChange={(z) => root.setZoom(z)}
          cropShape={cropShape}
          aspect={aspect}
          showGrid={showGrid}
          onCropComplete={(a, p) => root.onCropComplete(a, p)}
          {...props}
        />
      )}
    </div>
  )
}

export function ImageCropperZoom ({ min = 1, max = 3, step = 0.01, className, ...props }: Omit<React.ComponentProps<'div'>, 'children'> & { min?: number, max?: number, step?: number }) {
  const root = useImageCropperRoot()
  return (
    <div data-slot='image-cropper-zoom' className={cn('lily-image-cropper-zoom-1 flex items-center gap-3 px-1 text-(--text)/40', className)} {...props}>
      <ZoomOutIcon className='lily-image-cropper-zoom-2 size-4 shrink-0' aria-hidden='true' />
      <Slider
        value={root.zoom}
        onValueChange={(value) => root.setZoom(Array.isArray(value) ? value[0] : value)}
        min={min}
        max={max}
        step={step}
        aria-label='Zoom'
      />
      <ZoomInIcon className='lily-image-cropper-zoom-3 size-4 shrink-0' aria-hidden='true' />
    </div>
  )
}

export function ImageCropperControls ({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='image-cropper-controls' className={cn('lily-image-cropper-controls-1 flex w-full items-center justify-end gap-2', className)} {...props} />
}

export function ImageCropperCrop ({ variant = 'solid', size = 'sm', onClick, children, className, ...props }: React.ComponentProps<typeof Button>) {
  const root = useImageCropperRoot()
  return (
    <Button
      variant={variant}
      size={size}
      loading={root.cropping}
      data-slot='image-cropper-crop'
      className={cn('lily-image-cropper-crop-1 gap-1.5', className)}
      onClick={(e) => {
        onClick?.(e as never)
        root.onCrop()
      }}
      {...props}
    >
      {children ?? (
        <>
          <CheckIcon className='lily-image-cropper-crop-2 size-4' aria-hidden='true' />
          Crop
        </>
      )}
    </Button>
  )
}

export function ImageCropperCancel ({ variant = 'ghost', size = 'sm', onClick, children, ...props }: React.ComponentProps<typeof Button>) {
  const root = useImageCropperRoot()
  return (
    <Button
      variant={variant}
      size={size}
      disabled={root.cropping}
      data-slot='image-cropper-cancel'
      onClick={(e) => {
        onClick?.(e as never)
        root.onCancel()
      }}
      {...props}
    >
      {children ?? 'Cancel'}
    </Button>
  )
}
