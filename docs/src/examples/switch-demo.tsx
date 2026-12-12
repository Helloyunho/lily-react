import { Label } from '@/registry/ui/label'
import { Switch } from '@/registry/ui/switch'

export default function SwitchDemo () {
  return (
    <div className='flex items-center gap-3'>
      <Switch id='airplane' />
      <Label htmlFor='airplane'>Airplane mode</Label>
    </div>
  )
}
