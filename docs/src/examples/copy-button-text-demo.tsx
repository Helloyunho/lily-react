import { TerminalIcon } from 'lucide-react'
import { CopyButton } from '@/registry/ui/copy-button'

const command = 'pnpm add clsx tailwind-merge'

export default function CopyButtonTextDemo () {
  return (
    <CopyButton text={command} size='sm' icon={<TerminalIcon aria-hidden='true' />}>
      <span className='font-mono text-xs'>{command}</span>
    </CopyButton>
  )
}
