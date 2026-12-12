import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/registry/ui/carousel'

export default function CarouselDemo () {
  return (
    <div className='px-12'>
      <Carousel className='w-full max-w-xs'>
        <CarouselContent>
          {Array.from({ length: 5 }, (_, i) => (
            <CarouselItem key={i}>
              <div className='flex aspect-square items-center justify-center rounded-3xl bg-(--text)/5 text-4xl font-semibold tracking-[-2px] text-(--text)/72'>
                {i + 1}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}
