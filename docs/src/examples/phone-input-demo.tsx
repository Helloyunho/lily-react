import { useState } from 'react'
import { PhoneInput, type PhoneDetails } from '@/registry/ui/phone-input'

export default function PhoneInputDemo () {
  const [details, setDetails] = useState<PhoneDetails>()
  return (
    <div className='flex w-full max-w-xs flex-col gap-2'>
      <PhoneInput defaultCountry='US' onDetailsChange={setDetails} placeholder='Enter a phone number' />
      {details?.e164 && (
        <p className='text-xs tracking-[-0.3px] text-(--text)/56'>
          {details.valid ? 'Valid' : 'Invalid'} · {details.e164}
        </p>
      )}
    </div>
  )
}
