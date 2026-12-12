import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area'
import { cn } from '@/registry/lib/utils'

export function ScrollArea ({ className, orientation = 'vertical', fade = true, scrollbarXClasses, scrollbarYClasses, children, ...props }: ScrollAreaPrimitive.Root.Props & {
  orientation?: 'vertical' | 'horizontal' | 'both'
  fade?: boolean
  scrollbarXClasses?: string
  scrollbarYClasses?: string
}) {
  // Soften the edges so scrolled content fades out instead of cutting abruptly.
  const maskClass = !fade
    ? ''
    : orientation === 'horizontal'
      ? '[mask-image:linear-gradient(to_right,transparent,#000_0.9rem,#000_calc(100%-0.9rem),transparent)]'
      : '[mask-image:linear-gradient(to_bottom,transparent,#000_0.9rem,#000_calc(100%-0.9rem),transparent)]'

  return (
    <ScrollAreaPrimitive.Root data-slot='scroll-area' className={cn('relative', className)} {...props}>
      <ScrollAreaPrimitive.Viewport
        data-slot='scroll-area-viewport'
        className={cn('lily-scroll-area-1 size-full rounded-[inherit] outline-none', maskClass)}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      {(orientation === 'vertical' || orientation === 'both') && (
        <ScrollAreaScrollbar orientation='vertical' className={scrollbarYClasses} />
      )}
      {(orientation === 'horizontal' || orientation === 'both') && (
        <ScrollAreaScrollbar orientation='horizontal' className={scrollbarXClasses} />
      )}
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

export function ScrollAreaScrollbar ({ className, orientation = 'vertical', ...props }: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot='scroll-area-scrollbar'
      orientation={orientation}
      className={cn(
        'lily-scroll-area-scrollbar-1 flex touch-none p-0.5 transition-colors select-none',
        orientation === 'vertical' && 'lily-scroll-area-scrollbar-2 h-full w-2.5',
        orientation === 'horizontal' && 'lily-scroll-area-scrollbar-3 h-2.5 flex-col',
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot='scroll-area-thumb'
        className='lily-scroll-area-scrollbar-4 relative flex-1 rounded-full bg-(--text)/16 transition-colors hover:bg-(--text)/24'
      />
    </ScrollAreaPrimitive.Scrollbar>
  )
}
