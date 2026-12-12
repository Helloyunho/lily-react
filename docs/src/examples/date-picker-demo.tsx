import { useState } from 'react'
import { DatePicker } from '@/registry/ui/date-picker'

export default function DatePickerDemo () {
  const [value, setValue] = useState<Date | undefined>()
  return <DatePicker value={value} onValueChange={setValue} />
}
