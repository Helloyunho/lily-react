import { useState } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@/registry/ui/toggle-group'

export default function ToggleGroupDemo () {
  const [value, setValue] = useState(['center'])
  return (
    <ToggleGroup value={value} onValueChange={setValue}>
      <ToggleGroupItem value='left'>Left</ToggleGroupItem>
      <ToggleGroupItem value='center'>Center</ToggleGroupItem>
      <ToggleGroupItem value='right'>Right</ToggleGroupItem>
    </ToggleGroup>
  )
}
