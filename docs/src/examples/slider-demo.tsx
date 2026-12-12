import { useState } from 'react'
import { Slider } from '@/registry/ui/slider'

export default function SliderDemo () {
  const [value, setValue] = useState(50)
  return <Slider value={value} onValueChange={(v) => setValue(v as number)} max={100} step={1} className='max-w-xs' />
}
