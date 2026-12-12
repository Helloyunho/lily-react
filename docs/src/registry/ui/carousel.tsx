import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'
import { Button } from '@/registry/ui/button'

export type CarouselApi = UseEmblaCarouselType[1]
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0]
type CarouselPlugins = Parameters<typeof useEmblaCarousel>[1]

type CarouselContextValue = {
  carouselRef: UseEmblaCarouselType[0]
  api: CarouselApi
  orientation: 'horizontal' | 'vertical'
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
  scrollSnaps: number[]
  selectedIndex: number
  scrollTo: (index: number, jump?: boolean) => void
  handleKeyDown: (e: React.KeyboardEvent) => void
}

const CarouselContext = createContext<CarouselContextValue | null>(null)

export function useCarousel (name = 'This component') {
  const context = useContext(CarouselContext)
  if (!context) throw new Error(`${name} must be used within a <Carousel> component`)
  return context
}

export function Carousel ({ opts, plugins, setApi, orientation = 'horizontal', className, children, ...props }: React.ComponentProps<'div'> & {
  opts?: CarouselOptions
  plugins?: CarouselPlugins
  setApi?: (api: CarouselApi) => void
  orientation?: 'horizontal' | 'vertical'
}) {
  const [carouselRef, api] = useEmblaCarousel({ ...opts, axis: orientation === 'horizontal' ? 'x' : 'y' }, plugins)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback((emblaApi: NonNullable<CarouselApi>) => {
    setSelectedIndex(emblaApi.selectedScrollSnap())
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [])

  useEffect(() => {
    if (!api) return
    setApi?.(api)
    setScrollSnaps(api.scrollSnapList())
    onSelect(api)
    api.on('reInit', onSelect)
    api.on('select', onSelect)
    return () => {
      api.off('reInit', onSelect)
      api.off('select', onSelect)
    }
  }, [api, onSelect, setApi])

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api])
  const scrollNext = useCallback(() => api?.scrollNext(), [api])
  const scrollTo = useCallback((index: number, jump?: boolean) => api?.scrollTo(index, jump), [api])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollPrev()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollNext()
    }
  }, [scrollPrev, scrollNext])

  return (
    <CarouselContext.Provider value={{ carouselRef, api, orientation, scrollPrev, scrollNext, canScrollPrev, canScrollNext, scrollSnaps, selectedIndex, scrollTo, handleKeyDown }}>
      <div
        data-slot='carousel'
        className={cn('relative', className)}
        role='region'
        aria-roledescription='carousel'
        onKeyDownCapture={handleKeyDown}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

export function CarouselContent ({ className, ...props }: React.ComponentProps<'div'>) {
  const { carouselRef, orientation } = useCarousel('<CarouselContent>')
  return (
    <div ref={carouselRef} data-slot='carousel-content' className='lily-carousel-content-1 overflow-hidden'>
      <div className={cn('flex', orientation === 'horizontal' ? '-ms-4' : '-mt-4 flex-col', className)} {...props} />
    </div>
  )
}

export function CarouselItem ({ className, ...props }: React.ComponentProps<'div'>) {
  const { orientation } = useCarousel('<CarouselItem>')
  return (
    <div
      data-slot='carousel-item'
      role='group'
      aria-roledescription='slide'
      className={cn('lily-carousel-item-1 min-w-0 shrink-0 grow-0 basis-full', orientation === 'horizontal' ? 'ps-4' : 'pt-4', className)}
      {...props}
    />
  )
}

export function CarouselPrevious ({ className, variant = 'ghost', size = 'icon', ...props }: Omit<React.ComponentProps<typeof Button>, 'children'>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel('<CarouselPrevious>')
  return (
    <Button
      data-slot='carousel-previous'
      variant={variant}
      size={size}
      disabled={!canScrollPrev}
      className={cn(
        'lily-carousel-previous-1 absolute touch-manipulation rounded-full',
        orientation === 'horizontal' ? '-start-12 top-1/2 -translate-y-1/2' : 'start-1/2 -top-12 -translate-x-1/2 rotate-90',
        className
      )}
      onClick={() => scrollPrev()}
      {...props}
    >
      <ChevronLeftIcon className='lily-carousel-previous-2 size-4' aria-hidden='true' />
      <span className='lily-carousel-previous-3 sr-only'>Previous slide</span>
    </Button>
  )
}

export function CarouselNext ({ className, variant = 'ghost', size = 'icon', ...props }: Omit<React.ComponentProps<typeof Button>, 'children'>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel('<CarouselNext>')
  return (
    <Button
      data-slot='carousel-next'
      variant={variant}
      size={size}
      disabled={!canScrollNext}
      className={cn(
        'lily-carousel-next-1 absolute touch-manipulation rounded-full',
        orientation === 'horizontal' ? '-end-12 top-1/2 -translate-y-1/2' : 'start-1/2 -bottom-12 -translate-x-1/2 rotate-90',
        className
      )}
      onClick={() => scrollNext()}
      {...props}
    >
      <ChevronRightIcon className='lily-carousel-next-2 size-4' aria-hidden='true' />
      <span className='lily-carousel-next-3 sr-only'>Next slide</span>
    </Button>
  )
}
