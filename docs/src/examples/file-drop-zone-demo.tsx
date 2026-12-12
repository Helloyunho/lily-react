import { useState } from 'react'
import { FileDropZone } from '@/registry/ui/file-drop-zone'

export default function FileDropZoneDemo () {
  const [files, setFiles] = useState<string[]>([])
  return (
    <div className='flex w-full max-w-md flex-col gap-3'>
      <FileDropZone
        accept='image/*'
        maxFiles={5}
        fileCount={files.length}
        maxFileSize={5 * 1024 * 1024}
        onUpload={(uploaded) => setFiles((prev) => [...prev, ...uploaded.map((f) => f.name)])}
      />
      {files.length > 0 && (
        <ul className='flex flex-col gap-1 text-sm tracking-[-0.39px] text-(--text)/72'>
          {files.map((name) => <li key={name}>{name}</li>)}
        </ul>
      )}
    </div>
  )
}
