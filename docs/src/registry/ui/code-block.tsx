import { useEffect, useMemo, useState } from 'react'
import type { HighlighterCore } from 'shiki/core'
import { CheckIcon, ClipboardIcon, XIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'
import { useClipboard } from '@/registry/lib/use-clipboard'
import { getHighlighter } from '@/registry/lib/shiki'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/registry/ui/tooltip'

export type CodeBlockVariant = 'default' | 'secondary'

const variants: Record<CodeBlockVariant, string> = {
  default: 'bg-(--text)/5',
  secondary: 'bg-(--text)/8'
}

export function CodeBlock ({ className, variant = 'default', code, lang = 'tsx' }: {
  className?: string
  variant?: CodeBlockVariant
  /** The raw code to display and copy. */
  code: string
  /** A shiki language id loaded in `lib/shiki.ts`, e.g. `ts`, `tsx`, or `bash`. */
  lang?: string
}) {
  const [highlighter, setHighlighter] = useState<HighlighterCore>()
  const clipboard = useClipboard()

  useEffect(() => {
    let cancelled = false
    getHighlighter().then((instance) => {
      if (!cancelled) setHighlighter(instance)
    })
    return () => { cancelled = true }
  }, [])

  const html = useMemo(() => {
    if (!highlighter) return undefined
    try {
      return highlighter.codeToHtml(code, {
        lang,
        themes: { light: 'github-light-default', dark: 'github-dark' },
        defaultColor: false
      })
    } catch {
      // language not loaded in lib/shiki.ts — keep the plain-text fallback
      return undefined
    }
  }, [highlighter, code, lang])

  return (
    <div data-slot='code-block' className={cn('lily-code-block-1 relative overflow-hidden rounded-3xl', variants[variant], className)}>
      <div className='lily-code-block-7 no-scrollbar overflow-x-auto px-5 py-4 pe-14 font-mono text-sm leading-[1.7] [&_pre]:m-0 [&_pre]:bg-transparent [&_span]:text-(--shiki-light) dark:[&_span]:text-(--shiki-dark)'>
        {html
          ? <div dangerouslySetInnerHTML={{ __html: html }} />
          : <pre className='lily-code-block-2 text-(--text)/72'><code>{code}</code></pre>}
      </div>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger
            aria-label='Copy code'
            onClick={() => clipboard.copy(code)}
            className='lily-code-block-3 absolute end-3 top-3 inline-flex size-7 cursor-pointer items-center justify-center rounded-xl bg-(--text)/8 text-(--text)/56 transition-colors duration-150 hover:bg-(--text)/12 hover:text-(--text) focus-visible:outline-none'
          >
            {clipboard.status === 'success'
              ? <CheckIcon className='lily-code-block-4 size-4' aria-hidden='true' />
              : clipboard.status === 'failure'
                ? <XIcon className='lily-code-block-5 size-4' aria-hidden='true' />
                : <ClipboardIcon className='lily-code-block-6 size-4' aria-hidden='true' />}
          </TooltipTrigger>
          <TooltipContent>
            {clipboard.status === 'success' ? 'Copied' : clipboard.status === 'failure' ? 'Failed to copy' : 'Copy'}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  )
}
