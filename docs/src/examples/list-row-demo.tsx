import { useState } from 'react'
import { BellIcon } from 'lucide-react'
import { Button } from '@/registry/ui/button'
import { ListRow } from '@/registry/ui/list-row'
import { Switch } from '@/registry/ui/switch'

export default function ListRowDemo () {
  const [reminder, setReminder] = useState(true)
  const [saved, setSaved] = useState(false)
  return (
    <div className='w-full max-w-md'>
      <div className='overflow-hidden rounded-[20px] bg-(--bg-elevated) py-2'>
        <ListRow
          title='Class reminders'
          description='Get a reminder before your class'
          leading={<BellIcon className='size-6' />}
          trailing={<Switch aria-label='Class reminders' checked={reminder} onCheckedChange={setReminder} />}
        />
        <ListRow
          title='Drawing class'
          description='Sunday · North Studio'
          trailing={<Button size='sm' variant='soft' onClick={() => setSaved(!saved)}>{saved ? 'Saved' : 'Save'}</Button>}
        />
      </div>
    </div>
  )
}
