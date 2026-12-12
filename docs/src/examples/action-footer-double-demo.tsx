import { useState } from 'react'
import { ActionFooter } from '@/registry/ui/action-footer'
import { Button } from '@/registry/ui/button'
import { Top } from '@/registry/ui/top'

export default function ActionFooterDoubleDemo () {
  const [message, setMessage] = useState('')
  return (
    <div className='grid w-full max-w-sm gap-4'>
      <section aria-label='Double bottom action' className='flex min-h-[280px] flex-col overflow-hidden rounded-[20px] bg-(--bg-elevated)'>
        <Top title='Save your progress?' description='Pick up where you left off later.' />
        <ActionFooter className='mt-auto bg-transparent'>
          <Button variant='soft' tone='neutral' onClick={() => setMessage('Editing resumed')}>Go back</Button>
          <Button onClick={() => setMessage('Draft saved')}>Save draft</Button>
        </ActionFooter>
      </section>
      <p role='status' className='min-h-5 text-sm text-(--text)/56'>{message}</p>
    </div>
  )
}
