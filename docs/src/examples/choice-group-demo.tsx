import { useState } from 'react'
import { ChoiceGroup, ChoiceGroupItem } from '@/registry/ui/choice-group'

export default function ChoiceGroupDemo () {
  const [value, setValue] = useState('daily')
  return (
    <ChoiceGroup value={value} onValueChange={(v) => setValue(v as string)} aria-label='Period'>
      <ChoiceGroupItem value='daily'>Daily</ChoiceGroupItem>
      <ChoiceGroupItem value='weekly'>Weekly</ChoiceGroupItem>
      <ChoiceGroupItem value='monthly'>Monthly</ChoiceGroupItem>
    </ChoiceGroup>
  )
}
