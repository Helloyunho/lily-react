import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group'
import { Radio as RadioPrimitive } from '@base-ui/react/radio'
import { cn } from '@/registry/lib/utils'

export function RadioGroup ({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot='radio-group'
      className={cn('lily-radio-group-1 flex flex-col gap-3', className)}
      {...props}
    />
  )
}

export function RadioGroupItem ({ className, ...props }: Omit<RadioPrimitive.Root.Props, 'children'>) {
  return (
    <RadioPrimitive.Root
      data-slot='radio-group-item'
      className={cn(
        'lily-radio-group-item-1 flex aspect-square size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--text)/24 transition-colors duration-150 outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-checked:border-(--text)',
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        className='lily-radio-group-item-2 size-3 animate-in rounded-full bg-(--text) duration-150 zoom-in-50'
      />
    </RadioPrimitive.Root>
  )
}
