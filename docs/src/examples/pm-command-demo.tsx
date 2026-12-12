import { PMCommand } from '@/registry/ui/pm-command'

export default function PMCommandDemo () {
  return (
    <div className='flex w-full max-w-md flex-col gap-4'>
      <PMCommand command='execute' args={['shadcn@latest', 'add', 'button']} />
      <PMCommand variant='secondary' command='add' args={['@base-ui/react']} />
    </div>
  )
}
