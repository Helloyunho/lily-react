import { Slider as SliderPrimitive } from '@base-ui/react/slider'
import { cn } from '@/registry/lib/utils'

export function Slider ({ className, value, defaultValue, ...props }: Omit<SliderPrimitive.Root.Props, 'children'>) {
  const current = value ?? defaultValue ?? 0
  const thumbCount = Array.isArray(current) ? current.length : 1
  return (
    <SliderPrimitive.Root
      data-slot='slider'
      value={value}
      defaultValue={defaultValue}
      className={cn('lily-slider-1 w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto', className)}
      {...props}
    >
      <SliderPrimitive.Control
        className='relative flex touch-none items-center select-none data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:flex-col data-disabled:opacity-50'
      >
        <SliderPrimitive.Track
          data-slot='slider-track'
          className='lily-slider-2 relative grow overflow-hidden rounded-full bg-(--text)/12 data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5'
        >
          <SliderPrimitive.Indicator
            data-slot='slider-range'
            className='lily-slider-3 rounded-full bg-(--text)'
          />
        </SliderPrimitive.Track>
        {Array.from({ length: thumbCount }, (_, index) => (
          <SliderPrimitive.Thumb
            key={index}
            index={index}
            data-slot='slider-thumb'
            className='lily-slider-4 block size-5 shrink-0 rounded-full border border-(--text)/8 bg-(--bg-elevated) shadow-sm transition-[box-shadow,transform] outline-none focus-visible:ring-2 focus-visible:ring-(--text)/24 active:scale-110 data-disabled:pointer-events-none data-disabled:opacity-50'
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}
