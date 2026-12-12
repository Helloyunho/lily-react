import { Separator } from '@/registry/ui/separator'

export default function SeparatorDemo () {
  return (
    <div className='flex w-full max-w-sm flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <p className='text-base font-medium tracking-[-0.48px] text-(--text)'>lily</p>
        <p className='text-sm tracking-[-0.39px] text-(--text)/72'>A calm React component library.</p>
      </div>
      <Separator />
      <div className='flex h-5 items-center gap-4 text-sm tracking-[-0.39px] text-(--text)/56'>
        <span>Docs</span>
        <Separator orientation='vertical' />
        <span>Components</span>
        <Separator orientation='vertical' />
        <span>GitHub</span>
      </div>
    </div>
  )
}
