import { useState } from 'react'
import { Badge } from '@/registry/ui/badge'
import { Button } from '@/registry/ui/button'
import { ListRow } from '@/registry/ui/list-row'
import { Top } from '@/registry/ui/top'

export default function TopDemo () {
  const [saved, setSaved] = useState(false)
  return (
    <div className='w-full max-w-md'>
      <section className='overflow-hidden rounded-[20px] bg-(--bg-elevated)'>
        <Top
          eyebrow='Weekend workshop'
          title='Make your own pottery'
          description='Shape, glaze, and make something of your own.'
          accessory={<Badge>Beginner</Badge>}
        />
        <ListRow title='Saturday at 2 PM' description='Clay Studio · 2 hours' />
        <div className='p-4'>
          <Button variant='soft' className='w-full' onClick={() => setSaved(!saved)}>
            {saved ? 'Added to favorites' : 'Add to favorites'}
          </Button>
        </div>
      </section>
    </div>
  )
}
