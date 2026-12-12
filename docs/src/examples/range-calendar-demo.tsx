import { useState } from 'react'
import { RangeCalendar, type DateRange } from '@/registry/ui/range-calendar'

const start = new Date()
const end = new Date(start.getTime() + 4 * 24 * 60 * 60 * 1000)

export default function RangeCalendarDemo () {
  const [range, setRange] = useState<DateRange | undefined>({ from: start, to: end })
  return <RangeCalendar selected={range} onSelect={setRange} />
}
