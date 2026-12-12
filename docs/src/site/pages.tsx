import { Suspense, lazy, useEffect, type ComponentType } from 'react'
import { Link, useLocation } from 'react-router'
import { MDXProvider } from '@mdx-js/react'
import { buttonVariants } from '@/registry/ui/button'
import { Badge } from '@/registry/ui/badge'
import { contentPath, docsNav, findNeighbors } from './nav'
import { mdxComponents } from './mdx-components'

type Doc = { default: ComponentType, frontmatter: { title: string, description?: string, links?: { source?: string } } }
const docModules = import.meta.glob<Doc>('/content/**/*.mdx')
const lazyDocs = new Map<string, ComponentType<{ components?: typeof mdxComponents }>>()

function getDoc (path: string) {
  let doc = lazyDocs.get(path)
  if (!doc) {
    const load = docModules[path]
    doc = load ? lazy(load as never) : undefined
    if (doc) lazyDocs.set(path, doc)
  }
  return doc
}

export function NotFound () {
  return (
    <div className='flex flex-1 flex-col items-center justify-center gap-4 py-24'>
      <h1 className='text-3xl font-semibold tracking-[-0.96px]'>Page not found</h1>
      <Link to='/docs' className={buttonVariants({ variant: 'soft' })}>Back to docs</Link>
    </div>
  )
}

export function DocPage () {
  const pathname = useLocation().pathname.replace(/(.)\/$/, '$1')
  const Doc = getDoc(contentPath(pathname))
  const item = docsNav.flatMap((s) => s.items).find((i) => i.href === pathname)
  const neighbors = findNeighbors(pathname)

  useEffect(() => {
    document.title = item ? `${item.title} — lily` : 'lily'
  }, [item])

  if (!Doc) return <NotFound />
  return (
    <article data-docs-article className='max-w-3xl min-w-0'>
      <MDXProvider components={mdxComponents}>
        <Suspense fallback={null}>
          <Doc />
        </Suspense>
      </MDXProvider>
      {(neighbors.previous || neighbors.next) && (
        <div className='mt-14 flex items-center gap-3 border-t border-(--text)/8 pt-6'>
          {neighbors.previous && <Link to={neighbors.previous.href} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>← {neighbors.previous.title}</Link>}
          {neighbors.next && <Link to={neighbors.next.href} className={buttonVariants({ variant: 'ghost', size: 'sm', className: 'ms-auto' })}>{neighbors.next.title} →</Link>}
        </div>
      )}
    </article>
  )
}

export function SourceBadge ({ name }: { name: string }) {
  return <Badge href={`https://github.com/Helloyunho/lily-react/tree/main/docs/src/registry/ui/${name}.tsx`} target='_blank' rel='noreferrer'>Source ↗</Badge>
}
