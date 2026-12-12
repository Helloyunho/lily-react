import { useState } from 'react'
import { ActionFooter } from '@/registry/ui/action-footer'
import { Button } from '@/registry/ui/button'
import { Top } from '@/registry/ui/top'

export default function ActionFooterDemo () {
  const [message, setMessage] = useState('')
  return (
    <div className='grid w-full max-w-sm gap-4'>
      <section aria-label='Single bottom action' className='flex min-h-[280px] flex-col overflow-hidden rounded-[20px] bg-(--bg-elevated)'>
        <Top title='Join a workshop' description='An afternoon of making small bowls' />
        <p className='px-4 text-[15px] leading-relaxed text-(--text)/56'>All skill levels welcome. Tools and materials are provided.</p>
        <ActionFooter className='mt-auto bg-transparent'>
          <Button onClick={() => setMessage('Booking started')}>Book now</Button>
        </ActionFooter>
      </section>
      <p role='status' className='min-h-5 text-sm text-(--text)/56'>{message}</p>
    </div>
  )
}
