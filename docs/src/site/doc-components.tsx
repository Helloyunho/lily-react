import { Suspense, lazy, useEffect, useState, type ComponentType, type ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/registry/lib/utils'
import { docsNav } from './nav'
import { CodeBlock } from '@/registry/ui/code-block'
import { PMCommand } from '@/registry/ui/pm-command'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/ui/tabs'

const demoModules = import.meta.glob<{ default: ComponentType }>('/src/examples/*.tsx')
const demoSources = import.meta.glob<string>('/src/examples/*.tsx', { query: '?raw', import: 'default' })

const lazyDemos = new Map<string, ComponentType>()
function getDemo (name: string) {
  let demo = lazyDemos.get(name)
  if (!demo) {
    const load = demoModules[`/src/examples/${name}.tsx`]
    demo = load ? lazy(load) : () => <p className='text-sm text-(--text)/56'>Demo “{name}” not found.</p>
    lazyDemos.set(name, demo)
  }
  return demo
}

function DemoSource ({ name }: { name: string }) {
  const [code, setCode] = useState<string>()
  useEffect(() => {
    const load = demoSources[`/src/examples/${name}.tsx`]
    if (load) load().then(setCode).catch(() => setCode(undefined))
  }, [name])
  return <CodeBlock code={code ?? ''} lang='tsx' className='[&_pre]:max-h-[34rem]' />
}

export function ComponentPreview ({ name, align = 'center', className }: {
  name: string
  align?: 'center' | 'start' | 'end'
  className?: string
}) {
  const Demo = getDemo(name)
  return (
    <Tabs variant='segmented' defaultValue='preview' className='my-6 gap-0'>
      <TabsList className='mb-3'>
        <TabsTrigger value='preview'>Preview</TabsTrigger>
        <TabsTrigger value='code'>Code</TabsTrigger>
      </TabsList>
      <TabsContent value='preview'>
        <div
          data-preview={name}
          className={cn(
            'flex min-h-80 w-full justify-center rounded-3xl border border-(--text)/8 bg-(--bg) p-10',
            align === 'center' && 'items-center',
            align === 'start' && 'items-start',
            align === 'end' && 'items-end',
            className
          )}
        >
          <Suspense fallback={null}><Demo /></Suspense>
        </div>
      </TabsContent>
      <TabsContent value='code'>
        <DemoSource name={name} />
      </TabsContent>
    </Tabs>
  )
}

// Component install instructions: the CLI first, then the by-hand route.
export function ComponentInstall ({ name, deps = [], requires = [] }: { name: string, deps?: string[], requires?: string[] }) {
  return (
    <Tabs variant='segmented' defaultValue='cli' className='my-4 gap-0'>
      <TabsList className='mb-3'>
        <TabsTrigger value='cli'>CLI</TabsTrigger>
        <TabsTrigger value='manual'>Manual</TabsTrigger>
      </TabsList>
      <TabsContent value='cli'>
        <PMCommand command='execute' args={['lily-react@latest', 'add', name]} />
      </TabsContent>
      <TabsContent value='manual' className='flex flex-col gap-3'>
        {deps.length > 0 && (
          <>
            <p>Install the dependencies:</p>
            <PMCommand command='add' args={deps} />
          </>
        )}
        <p>
          Copy <code>src/registry/ui/{name}.tsx</code> into your project (for example <code>src/components/ui/{name}.tsx</code>)
          and adjust the <code>@/registry/…</code> imports to match your paths.
          {requires.length > 0 && (
            <> It also uses {requires.map((r, i) => <span key={r}>{i > 0 && ', '}<Link to={`/docs/components/${r}`}><code>{r}</code></Link></span>)}, so copy those too.</>
          )}
        </p>
      </TabsContent>
    </Tabs>
  )
}

export function Steps ({ children }: { children: ReactNode }) {
  return <div className='my-6'>{children}</div>
}

export function Callout ({ title, children }: { title?: string, children: ReactNode }) {
  return (
    <div className='my-6 rounded-2xl bg-(--text)/5 px-5 py-4 text-sm leading-[1.7] tracking-[-0.39px]'>
      {title && <p className='mb-1 font-medium'>{title}</p>}
      {children}
    </div>
  )
}

export function ComponentsList () {
  const items = docsNav[1].items.filter((i) => i.href !== '/docs/components')
  return (
    <ul className='grid grid-cols-2 gap-2 ps-0 sm:grid-cols-3 lg:grid-cols-4'>
      {items.map((item) => (
        <li key={item.href} className='list-none'>
          <Link to={item.href} className='block rounded-2xl bg-(--text)/5 px-4 py-3 text-sm tracking-[-0.39px] transition-colors duration-150 hover:bg-(--text)/8'>{item.title}</Link>
        </li>
      ))}
    </ul>
  )
}
