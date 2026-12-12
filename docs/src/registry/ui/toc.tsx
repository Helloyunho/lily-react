import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '@/registry/lib/utils'

export type TocItem = { title: string, url: string, items?: TocItem[] }

type FlatTocItem = { title: string, url: string, depth: number }

function flatten (items: TocItem[], depth = 0): FlatTocItem[] {
  return items.flatMap((item) => [
    { title: item.title, url: item.url, depth },
    ...(item.items ? flatten(item.items, depth + 1) : [])
  ])
}

// Proximity focus: scale the label without changing the link's layout height.
const spring = 'cubic-bezier(0.34,1.56,0.64,1)'

function scale (index: number, activeIndex: number) {
  if (activeIndex < 0) return 1
  const distance = Math.abs(index - activeIndex)
  return distance === 0 ? 1.08 : distance === 1 ? 1 : distance === 2 ? 0.96 : 0.92
}

function opacity (index: number, activeIndex: number) {
  if (activeIndex < 0) return 0.38
  const distance = Math.abs(index - activeIndex)
  return distance === 0 ? 1 : distance === 1 ? 0.48 : distance === 2 ? 0.3 : 0.2
}

export function Toc ({ toc, title = 'On this page', numbered = false, offset = 100, root, className }: {
  toc: TocItem[]
  title?: string
  /** Prefix each item with a 1.1-style outline number. */
  numbered?: boolean
  /** Distance from the top (px) that counts as "current". */
  offset?: number
  /** Scroll container to spy on. Defaults to the window. */
  root?: HTMLElement | null
  className?: string
}) {
  const flat = useMemo(() => flatten(toc), [toc])
  const navRef = useRef<HTMLElement>(null)
  const [activeId, setActiveId] = useState('')
  const activeIndex = activeId ? flat.findIndex((item) => item.url.replace(/^#/, '') === activeId) : -1

  // Outline numbering (1, 1.1, 1.1.1 …) derived from heading depth.
  const numbering = useMemo(() => {
    if (!numbered || !flat.length) return [] as string[]
    const minDepth = Math.min(...flat.map((heading) => heading.depth))
    const counters: Record<number, number> = {}
    return flat.map((heading) => {
      counters[heading.depth] = (counters[heading.depth] ?? 0) + 1
      for (const depth of Object.keys(counters).map(Number).filter((depth) => depth > heading.depth)) counters[depth] = 0
      const parts: number[] = []
      for (let depth = minDepth; depth <= heading.depth; depth++) parts.push(counters[depth] ?? 0)
      return parts.join('.')
    })
  }, [flat, numbered])

  useEffect(() => {
    const target: HTMLElement | Window = root ?? window

    function update () {
      const scrollTop = root ? root.scrollTop : window.scrollY
      const containerTop = root ? root.getBoundingClientRect().top : 0
      const viewport = root ? root.clientHeight : window.innerHeight
      const scrollHeight = root ? root.scrollHeight : document.documentElement.scrollHeight

      // A heading only becomes current once it can be scrolled to within `offset` of the
      // top — which the ones in the last screenful never can, so the highlight used to
      // stall on an earlier heading. In that final stretch the line sweeps down to the
      // bottom of the viewport instead, picking the trailing headings up on the way.
      const tail = Math.max(0, viewport - offset)
      const maxScroll = Math.max(0, scrollHeight - viewport)
      const sweep = Math.min(tail, Math.max(0, scrollTop - (maxScroll - tail)))
      const y = scrollTop + offset + sweep

      let active = ''
      for (const item of flat) {
        const element = document.getElementById(item.url.replace(/^#/, ''))
        if (!element) continue
        const top = root
          ? element.getBoundingClientRect().top - containerTop + scrollTop
          : element.getBoundingClientRect().top + window.scrollY
        if (top <= y) active = element.id
      }

      // Above the first heading nothing has passed the line, but that section is what you
      // are reading — keep the first item current rather than dropping the highlight.
      setActiveId(active || flat[0]?.url.replace(/^#/, '') || '')
    }

    update()
    target.addEventListener('scroll', update, { passive: true })
    // the sweep depends on viewport height, so a resize changes the answer
    window.addEventListener('resize', update, { passive: true })
    return () => {
      target.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [flat, offset, root])

  // Keep the active item scrolled into view within the TOC.
  useEffect(() => {
    if (activeIndex >= 0) {
      navRef.current?.querySelectorAll('a')[activeIndex]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [activeIndex])

  if (!flat.length) return null

  return (
    <div data-slot='toc' className={cn('lily-toc-1 flex flex-col', className)}>
      {title && <p className='lily-toc-2 pb-2 text-xs font-medium tracking-[-0.3px] text-(--text)/40'>{title}</p>}
      <nav ref={navRef} className='lily-toc-6 no-scrollbar flex max-h-[60vh] flex-col overflow-y-auto'>
        {flat.map((item, index) => (
          <a
            key={item.url}
            href={item.url}
            style={{ paddingInlineStart: `${item.depth * 0.75}rem` }}
            className='lily-toc-3 block py-[3px] text-[12.5px] leading-[1.5] tracking-[-0.3px]'
          >
            <span
              style={{
                transform: `scale(${scale(index, activeIndex)})`,
                opacity: opacity(index, activeIndex),
                fontWeight: activeIndex === index ? 500 : 400,
                color: 'var(--text)',
                transition: `transform 0.3s ${spring},opacity 0.2s ease`
              }}
              className='lily-toc-4 block w-[92.5%] origin-left will-change-[transform,opacity] motion-reduce:transition-none'
            >
              {numbered && <span className='lily-toc-5 me-1.5 opacity-40'>{numbering[index]}</span>}{item.title}
            </span>
          </a>
        ))}
      </nav>
    </div>
  )
}
