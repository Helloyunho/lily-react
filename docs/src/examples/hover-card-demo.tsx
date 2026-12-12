import { Avatar } from '@/registry/ui/avatar'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/registry/ui/hover-card'

export default function HoverCardDemo () {
  return (
    <HoverCard>
      <HoverCardTrigger href='https://example.com' target='_blank' rel='noreferrer' className='font-medium tracking-[-0.39px] underline underline-offset-4'>
        @example
      </HoverCardTrigger>
      <HoverCardContent>
        <div className='flex gap-3'>
          <Avatar src='/favicon.svg' alt='example' />
          <div className='flex flex-col gap-1'>
            <p className='font-medium'>example</p>
            <p className='text-xs leading-[1.5] text-(--text)/56'>Building lily — a React component library.</p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
