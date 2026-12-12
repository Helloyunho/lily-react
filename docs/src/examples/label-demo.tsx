import { Input } from '@/registry/ui/input'
import { Label } from '@/registry/ui/label'

export default function LabelDemo () {
  return (
    <div className='flex max-w-xs flex-col gap-2'>
      <Label htmlFor='email'>Email</Label>
      <Input id='email' type='email' placeholder='you@example.com' />
    </div>
  )
}
