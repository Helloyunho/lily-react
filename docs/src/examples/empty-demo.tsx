import { InboxIcon } from 'lucide-react'
import { Button } from '@/registry/ui/button'
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/registry/ui/empty'

export default function EmptyDemo () {
  return (
    <Empty className='max-w-sm'>
      <EmptyMedia><InboxIcon aria-hidden='true' /></EmptyMedia>
      <EmptyTitle>No messages</EmptyTitle>
      <EmptyDescription>You&apos;re all caught up. New messages will show up here.</EmptyDescription>
      <Button size='sm' variant='soft' className='mt-2'>Refresh</Button>
    </Empty>
  )
}
