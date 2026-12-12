import { useState } from 'react'
import { Button } from '@/registry/ui/button'
import { FileDropZone, FileDropZoneTrigger } from '@/registry/ui/file-drop-zone'

export default function FileDropZoneTriggerDemo () {
  const [files, setFiles] = useState<string[]>([])
  return (
    <FileDropZone
      className='flex w-full max-w-md items-center gap-3 rounded-3xl bg-(--text)/5 p-4'
      clickToSelect={false}
      maxFiles={1}
      accept='image/*'
      onUpload={(uploaded) => setFiles(uploaded.map((file) => file.name))}
    >
      <div className='min-w-0 flex-1 text-sm text-(--text)/72'>{files[0] ?? 'No image selected'}</div>
      <FileDropZoneTrigger render={(props) => <Button {...props} size='md' className='shrink-0'>Choose image</Button>} />
    </FileDropZone>
  )
}
