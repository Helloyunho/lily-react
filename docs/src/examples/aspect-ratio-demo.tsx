import { AspectRatio } from '@/registry/ui/aspect-ratio'

export default function AspectRatioDemo () {
  return (
    <div className='w-full max-w-sm'>
      <AspectRatio ratio={16 / 9}>
        <div className='flex size-full items-center justify-center rounded-3xl bg-(--text)/8 text-sm tracking-[-0.39px] text-(--text)/56'>
          16 / 9
        </div>
      </AspectRatio>
    </div>
  )
}
