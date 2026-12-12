import { ScrollArea } from '@/registry/ui/scroll-area'

const tags = Array.from({ length: 24 }, (_, i) => `Item ${i + 1}`)

export default function ScrollAreaDemo () {
  return (
    <ScrollArea className='h-56 w-full max-w-xs rounded-3xl bg-(--bg-elevated)'>
      <div className='flex flex-col gap-2.5 px-4 py-4 text-sm tracking-[-0.39px] text-(--text)/72'>
        {tags.map((tag) => <div key={tag}>{tag}</div>)}
      </div>
    </ScrollArea>
  )
}
