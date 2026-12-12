import { useState } from 'react'
import { CheckIcon } from 'lucide-react'
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperNav, StepperNext, StepperPrevious, StepperSeparator, StepperTitle, StepperTrigger } from '@/registry/ui/stepper'

const steps = [
  { title: 'Account', description: 'Your details' },
  { title: 'Profile', description: 'Set up profile' },
  { title: 'Finish', description: 'Review & submit' }
]

export default function StepperDemo () {
  const [step, setStep] = useState(1)
  return (
    <Stepper step={step} onStepChange={setStep}>
      <div className='flex w-full max-w-xl flex-col gap-8'>
        <StepperNav>
          {steps.map((s, i) => (
            <StepperItem key={s.title} step={i + 1}>
              <StepperTrigger>
                <StepperIndicator>{step > i + 1 ? <CheckIcon aria-hidden='true' /> : i + 1}</StepperIndicator>
                <StepperTitle>{s.title}</StepperTitle>
                <StepperDescription>{s.description}</StepperDescription>
              </StepperTrigger>
              <StepperSeparator />
            </StepperItem>
          ))}
        </StepperNav>
        <div className='flex justify-between'>
          <StepperPrevious size='sm'>Back</StepperPrevious>
          <StepperNext size='sm'>Next</StepperNext>
        </div>
      </div>
    </Stepper>
  )
}
