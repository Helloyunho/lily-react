import { useEffect, useState } from 'react'
import { cn } from '@/registry/lib/utils'

type Heading = { id: string, text: string, level: number }

// Reads the h2/h3 headings (ids added by rehype-slug) from the rendered article.
export function DocsToc ({ watch }: { watch: string }) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState('')

  useEffect(() => {
    const read = () => {
      const nodes = [...document.querySelectorAll<HTMLElement>('[data-docs-article] h2[id], [data-docs-article] h3[id]')]
      setHeadings(nodes.map((n) => ({ id: n.id, text: n.textContent ?? '', level: n.tagName === 'H2' ? 2 : 3 })))
    }
    // the page content is lazy, so re-read until it settles
    const timer = setTimeout(read, 50)
    const observer = new MutationObserver(read)
    const article = document.querySelector('[data-docs-article]')
    if (article) observer.observe(article, { childList: true, subtree: true })
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [watch])

  useEffect(() => {
    if (!headings.length) return
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((e) => e.isIntersecting)
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-80px 0px -70% 0px' })
    headings.forEach((h) => {
      const el = document.getElementById(h.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [headings])

  if (!headings.length) return null
  return (
    <nav aria-label='On this page' className='flex flex-col gap-1'>
      <p className='px-3 pb-1 text-xs font-medium tracking-[-0.3px] text-(--text)/40'>On this page</p>
      {headings.map((h) => (
        <a
          key={h.id}
          href={`#${h.id}`}
          className={cn('rounded-lg px-3 py-1 text-sm tracking-[-0.39px] transition-colors duration-150', h.level === 3 && 'ps-6', active === h.id ? 'text-(--text)' : 'text-(--text)/56 hover:text-(--text)')}
        >
          {h.text}
        </a>
      ))}
    </nav>
  )
}
