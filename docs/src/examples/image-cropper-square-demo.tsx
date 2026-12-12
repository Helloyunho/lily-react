import { useState } from 'react'
import { ImageCropper, ImageCropperCancel, ImageCropperControls, ImageCropperCrop, ImageCropperCropper, ImageCropperDialog, ImageCropperPreview, ImageCropperUploadTrigger, ImageCropperZoom } from '@/registry/ui/image-cropper'

export default function ImageCropperSquareDemo () {
  const [src, setSrc] = useState('')
  return (
    <ImageCropper src={src} onSrcChange={setSrc}>
      <ImageCropperUploadTrigger>
        <ImageCropperPreview
          render={({ src }) => (
            <div className='flex size-24 items-center justify-center overflow-hidden rounded-2xl bg-(--text)/5 text-sm text-(--text)/40'>
              {src ? <img src={src} alt='' className='size-full object-cover' /> : 'Upload'}
            </div>
          )}
        />
      </ImageCropperUploadTrigger>
      <ImageCropperDialog>
        <ImageCropperCropper cropShape='rect' aspect={16 / 9} />
        <ImageCropperZoom />
        <ImageCropperControls>
          <ImageCropperCancel />
          <ImageCropperCrop />
        </ImageCropperControls>
      </ImageCropperDialog>
    </ImageCropper>
  )
}
