import { useState } from 'react'
import { TagsInput } from '@/registry/ui/tags-input'

export default function TagsInputDemo () {
  const [value, setValue] = useState(['react', 'tailwind'])
  return <TagsInput value={value} onValueChange={setValue} placeholder='Add a tag…' className='max-w-sm' />
}
