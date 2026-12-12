import { useState } from 'react'
import { ChoiceGroup, ChoiceGroupItem } from '@/registry/ui/choice-group'

export default function ChoiceGroupLargeDemo () {
  const [value, setValue] = useState('photo')
  return (
    <ChoiceGroup size='lg' value={value} onValueChange={(v) => setValue(v as string)} aria-label='Media type'>
      <ChoiceGroupItem value='photo'>Photos</ChoiceGroupItem>
      <ChoiceGroupItem value='video'>Videos</ChoiceGroupItem>
    </ChoiceGroup>
  )
}
