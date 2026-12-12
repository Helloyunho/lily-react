import { Button } from '@/registry/ui/button'

export default function ButtonDemo () {
  return (
    <div className='flex flex-wrap items-center gap-3'>
      <Button>Solid</Button>
      <Button variant='soft'>Soft</Button>
      <Button variant='ghost'>Ghost</Button>
      <Button variant='destructive'>Destructive</Button>
    </div>
  )
}
