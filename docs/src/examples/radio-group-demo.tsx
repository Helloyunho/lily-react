import { Label } from '@/registry/ui/label'
import { RadioGroup, RadioGroupItem } from '@/registry/ui/radio-group'

export default function RadioGroupDemo () {
  return (
    <RadioGroup defaultValue='comfortable'>
      {['default', 'comfortable', 'compact'].map((value) => (
        <div key={value} className='flex items-center gap-3'>
          <RadioGroupItem value={value} id={`r-${value}`} />
          <Label htmlFor={`r-${value}`} className='capitalize'>{value}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}
