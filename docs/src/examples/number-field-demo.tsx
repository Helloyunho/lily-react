import { useState } from 'react'
import { NumberField } from '@/registry/ui/number-field'

export default function NumberFieldDemo () {
  const [value, setValue] = useState<number | null>(1)
  return <NumberField value={value} onChange={setValue} min={0} max={10} />
}
