import { useState } from 'react'
import { toast } from '@/registry/ui/sonner'
import { ImageCropper, ImageCropperCancel, ImageCropperControls, ImageCropperCrop, ImageCropperCropper, ImageCropperDialog, ImageCropperPreview, ImageCropperUploadTrigger, ImageCropperZoom } from '@/registry/ui/image-cropper'

export default function ImageCropperDemo () {
  const [src, setSrc] = useState('/favicon.svg')
  return (
    <ImageCropper
      src={src}
      onSrcChange={setSrc}
      onCropped={() => toast.success('Cropped!')}
      onUnsupportedFile={(file) => toast.error(`Unsupported file type: ${file.type}`)}
    >
      <ImageCropperUploadTrigger><ImageCropperPreview /></ImageCropperUploadTrigger>
      <ImageCropperDialog>
        <ImageCropperCropper />
        <ImageCropperZoom />
        <ImageCropperControls>
          <ImageCropperCancel />
          <ImageCropperCrop />
        </ImageCropperControls>
      </ImageCropperDialog>
    </ImageCropper>
  )
}
