import { useEffect, useState } from 'react'
import { Progress } from '@/registry/ui/progress'

export default function ProgressDemo () {
  const [value, setValue] = useState(13)
  useEffect(() => {
    const timer = setTimeout(() => setValue(66), 400)
    return () => clearTimeout(timer)
  }, [])
  return <Progress value={value} className='max-w-sm' />
}
