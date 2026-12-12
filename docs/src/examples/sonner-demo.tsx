import { Button } from '@/registry/ui/button'
import { Toaster, toast } from '@/registry/ui/sonner'

export default function SonnerDemo () {
  return (
    <>
      <Toaster />
      <Button variant='soft' onClick={() => toast('Event created', { description: 'Sunday, December 03 at 9:00 AM' })}>
        Show toast
      </Button>
    </>
  )
}
