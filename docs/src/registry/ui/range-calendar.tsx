import type { DateRange } from '@daypicker/react'
import { Calendar, CalendarDayButton } from '@/registry/ui/calendar'
import { cn } from '@/registry/lib/utils'

export type { DateRange }

type RangeCalendarProps = Omit<React.ComponentProps<typeof Calendar>, 'mode' | 'selected' | 'onSelect' | 'required'> & {
  selected?: DateRange
  onSelect?: (range: DateRange | undefined) => void
}

// Endpoints are solid, the days between sit on a soft band that joins them.
export function RangeCalendar ({ className, classNames, components, locale, ...props }: RangeCalendarProps) {
  return (
    <Calendar
      mode='range'
      locale={locale}
      data-slot='range-calendar'
      className={cn('lily-range-calendar-1', className)}
      classNames={{
        day: 'relative size-9 p-0 text-center',
        range_start: 'rounded-l-2xl bg-(--text)/8',
        range_middle: 'bg-(--text)/8',
        range_end: 'rounded-r-2xl bg-(--text)/8',
        ...classNames
      }}
      components={{
        DayButton: (dayProps) => (
          <CalendarDayButton
            locale={locale}
            {...dayProps}
            className={cn(
              // middle days stay on the band instead of going solid
              'data-range-middle:data-selected:bg-transparent data-range-middle:data-selected:font-normal data-range-middle:data-selected:text-(--text)',
              dayProps.className
            )}
          />
        ),
        ...components
      }}
      {...(props as object)}
    />
  )
}
