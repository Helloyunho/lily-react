import { BoldIcon } from 'lucide-react'
import { Toggle } from '@/registry/ui/toggle'

export default function ToggleDemo () {
  return (
    <Toggle aria-label='Toggle bold'>
      <BoldIcon aria-hidden='true' />
      Bold
    </Toggle>
  )
}
