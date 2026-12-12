import type { ComponentProps, ReactElement, ReactNode } from 'react'
import type { MDXComponents } from 'mdx/types'
import { Link } from 'react-router'
import { LinkIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'
import { CodeBlock } from '@/registry/ui/code-block'
import { PMCommand } from '@/registry/ui/pm-command'
import { Callout, ComponentInstall, ComponentPreview, ComponentsList, Steps } from './doc-components'

function heading (Tag: 'h2' | 'h3' | 'h4', classes: string) {
  return function Heading ({ className, children, id, ...props }: ComponentProps<'h2'>) {
    return (
      <Tag id={id} className={cn('group scroll-mt-20 font-semibold', classes, className)} {...props}>
        {children}
        {id && (
          <a href={`#${id}`} aria-label='Link to section' className='ms-2 inline-block align-middle text-(--text)/24 opacity-0 transition-opacity duration-150 group-hover:opacity-100'>
            <LinkIcon className='size-3.5' aria-hidden='true' />
          </a>
        )}
      </Tag>
    )
  }
}

function textOf (node: ReactNode): string {
  if (typeof node === 'string') return node
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (node && typeof node === 'object' && 'props' in node) return textOf((node as ReactElement<{ children?: ReactNode }>).props.children)
  return ''
}

const langAlias: Record<string, string> = { sh: 'bash', shell: 'bash', jsx: 'tsx', ts: 'ts', typescript: 'ts' }

export const mdxComponents: MDXComponents = {
  h1: ({ className, ...props }: ComponentProps<'h1'>) => <h1 className={cn('text-3xl font-semibold tracking-[-0.96px]', className)} {...props} />,
  h2: heading('h2', 'mt-12 mb-4 text-xl tracking-[-0.6px]'),
  h3: heading('h3', 'mt-8 mb-3 text-base tracking-[-0.48px]'),
  h4: heading('h4', 'mt-6 mb-2 text-sm tracking-[-0.39px]'),
  p: ({ className, ...props }: ComponentProps<'p'>) => <p className={cn('my-4 text-sm leading-[1.8] tracking-[-0.39px] text-(--text)/72', className)} {...props} />,
  a: ({ href = '', className, ...props }: ComponentProps<'a'>) => {
    const cls = cn('font-medium text-(--text) underline decoration-(--text)/24 underline-offset-4 transition-colors duration-150 hover:decoration-(--text)', className)
    if (href.startsWith('/')) return <Link to={href} className={cls} {...props} />
    return <a href={href} className={cls} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} {...props} />
  },
  ul: ({ className, ...props }: ComponentProps<'ul'>) => <ul className={cn('my-4 ms-5 list-disc text-sm leading-[1.8] tracking-[-0.39px] text-(--text)/72 marker:text-(--text)/24', className)} {...props} />,
  ol: ({ className, ...props }: ComponentProps<'ol'>) => <ol className={cn('my-4 ms-5 list-decimal text-sm leading-[1.8] tracking-[-0.39px] text-(--text)/72', className)} {...props} />,
  li: ({ className, ...props }: ComponentProps<'li'>) => <li className={cn('my-1 ps-1', className)} {...props} />,
  strong: ({ className, ...props }: ComponentProps<'strong'>) => <strong className={cn('font-semibold text-(--text)', className)} {...props} />,
  blockquote: ({ className, ...props }: ComponentProps<'blockquote'>) => <blockquote className={cn('my-6 border-s-2 border-(--text)/16 ps-4 text-(--text)/56', className)} {...props} />,
  hr: () => <hr className='my-10 border-(--text)/8' />,
  code: ({ className, ...props }: ComponentProps<'code'>) => (
    <code className={cn('rounded-md bg-(--text)/8 px-1.5 py-0.5 font-mono text-[0.85em] text-(--text)', className)} {...props} />
  ),
  pre: ({ children }: ComponentProps<'pre'>) => {
    const child = children as ReactElement<{ className?: string, children?: ReactNode }>
    const lang = /language-(\w+)/.exec(child?.props?.className ?? '')?.[1] ?? 'tsx'
    const code = textOf(child?.props?.children).replace(/\n$/, '')
    return <CodeBlock code={code} lang={langAlias[lang] ?? lang} className='my-6 [&_pre]:max-h-[34rem]' />
  },
  table: (props: ComponentProps<'table'>) => <div className='my-6 w-full overflow-x-auto rounded-2xl border border-(--text)/8'><table className='w-full text-sm' {...props} /></div>,
  th: ({ className, ...props }: ComponentProps<'th'>) => <th className={cn('border-b border-(--text)/8 px-4 py-2 text-start font-medium', className)} {...props} />,
  td: ({ className, ...props }: ComponentProps<'td'>) => <td className={cn('border-b border-(--text)/5 px-4 py-2 align-top text-(--text)/72 last-of-type:border-b-0', className)} {...props} />,
  ComponentsList,
  ComponentPreview,
  ComponentInstall,
  PMCommand,
  Steps,
  Callout
}
