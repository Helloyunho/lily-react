import { PlusIcon } from 'lucide-react'
import { Button } from '@/registry/ui/button'

export default function ButtonSizesDemo () {
  return (
    <div className='flex flex-col items-center gap-4'>
      <div className='flex flex-wrap items-center gap-3'>
        <Button size='sm' variant='soft'>Small</Button>
        <Button variant='soft'>Default</Button>
        <Button size='lg' variant='soft'>Large</Button>
      </div>
      <div className='flex flex-wrap items-center gap-3'>
        <Button size='icon-sm' variant='ghost' aria-label='Add'><PlusIcon className='size-4' /></Button>
        <Button size='icon' variant='ghost' aria-label='Add'><PlusIcon className='size-5' /></Button>
        <Button size='icon-lg' variant='ghost' aria-label='Add'><PlusIcon className='size-5' /></Button>
      </div>
    </div>
  )
}
