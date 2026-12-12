import { Kbd } from '@/registry/ui/kbd'

export default function KbdDemo () {
  return (
    <div className='flex items-center gap-2 text-sm tracking-[-0.39px] text-(--text)/72'>
      Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to open search
    </div>
  )
}
