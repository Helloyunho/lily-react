import { useState } from 'react'
import { Toc } from '@/registry/ui/toc'

const sections = [
  { id: 'tocdemo-introduction', title: 'Introduction' },
  { id: 'tocdemo-installation', title: 'Installation' },
  { id: 'tocdemo-usage', title: 'Usage' },
  { id: 'tocdemo-styling', title: 'Styling' },
  { id: 'tocdemo-motion', title: 'Motion' },
  { id: 'tocdemo-accessibility', title: 'Accessibility' },
  { id: 'tocdemo-faq', title: 'FAQ' }
]

const toc = sections.map((s) => ({ title: s.title, url: `#${s.id}` }))
const filler = 'A copy-paste component library with one unified, soft, rounded style. Scroll this panel and watch the outline on the right bring the current section into focus.'

export default function TocDemo () {
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null)
  return (
    <div className='flex w-full max-w-xl gap-6'>
      <div ref={setScroller} className='no-scrollbar h-64 flex-1 overflow-y-auto rounded-3xl bg-(--bg-elevated) p-5'>
        {sections.map((s) => (
          <div key={s.id}>
            <h3 id={s.id} className='scroll-mt-5 text-base font-medium tracking-[-0.48px]'>{s.title}</h3>
            <p className='mt-2 mb-6 text-sm leading-[1.7] tracking-[-0.39px] text-(--text)/56'>{filler}</p>
          </div>
        ))}
      </div>
      <Toc toc={toc} root={scroller} offset={32} title='' numbered className='w-36 shrink-0 self-center' />
    </div>
  )
}
