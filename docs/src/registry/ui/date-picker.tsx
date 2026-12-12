import { useState } from 'react'
import { CalendarDaysIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'
import { Popover, PopoverTrigger, PopoverContent } from '@/registry/ui/popover'
import { Calendar } from '@/registry/ui/calendar'

const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' })

export function DatePicker ({ value: valueProp, defaultValue, onValueChange, placeholder = 'Pick a date', disabled = false, className }: {
  value?: Date
  defaultValue?: Date
  onValueChange?: (value: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}) {
  const [internalValue, setInternalValue] = useState<Date | undefined>(defaultValue)
  const [open, setOpen] = useState(false)
  const value = valueProp ?? internalValue

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={(props) => (
          <button
            {...props}
            type='button'
            disabled={disabled}
            data-slot='date-picker'
            className={cn(
              'lily-date-picker-1 inline-flex h-10 w-60 cursor-pointer items-center gap-2.5 rounded-3xl bg-(--text)/5 px-4 text-left text-sm tracking-[-0.39px] transition-colors duration-150 outline-none hover:bg-(--text)/8 disabled:pointer-events-none disabled:opacity-50',
              !value && 'text-(--text)/40',
              className
            )}
          >
            <CalendarDaysIcon className='lily-date-picker-2 size-4 shrink-0 text-(--text)/40' aria-hidden='true' />
            {value ? formatter.format(value) : placeholder}
          </button>
        )}
      />
      <PopoverContent className='lily-date-picker-3 w-auto p-0' align='start'>
        <Calendar
          mode='single'
          selected={value}
          onSelect={(next) => {
            setInternalValue(next)
            onValueChange?.(next)
            setOpen(false)
          }}
          className='lily-date-picker-4 bg-transparent'
        />
      </PopoverContent>
    </Popover>
  )
}
