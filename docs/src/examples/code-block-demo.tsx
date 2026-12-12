import { CodeBlock } from '@/registry/ui/code-block'

const code = `import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Counter () {
  const [count, setCount] = useState(0)
  return <Button onClick={() => setCount(count + 1)}>clicks: {count}</Button>
}`

export default function CodeBlockDemo () {
  return (
    <div className='flex w-full max-w-md flex-col gap-4'>
      <CodeBlock code={code} lang='tsx' />
      <CodeBlock variant='secondary' code='pnpm add clsx tailwind-merge' lang='bash' />
    </div>
  )
}
