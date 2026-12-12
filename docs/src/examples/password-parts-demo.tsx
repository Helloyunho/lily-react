import { useState } from 'react'
import type { ZxcvbnResult } from '@zxcvbn-ts/core'
import { FieldLabel } from '@/registry/ui/field'
import { PasswordInput, PasswordRoot, PasswordStrength, PasswordToggleVisibility } from '@/registry/ui/password'

const labels = ['Poor', 'Weak', 'Average', 'Strong', 'Secure']

export default function PasswordPartsDemo () {
  const [value, setValue] = useState('')
  const [result, setResult] = useState<ZxcvbnResult | null>(null)
  return (
    <PasswordRoot value={value} onValueChange={setValue} onResultChange={setResult} minScore={2} className='w-full max-w-xs'>
      <FieldLabel>Password</FieldLabel>
      <div className='relative'>
        <PasswordInput placeholder='Enter your password' />
        <PasswordToggleVisibility className='absolute end-1.5 top-1/2 -translate-y-1/2' />
      </div>
      <PasswordStrength labels={labels} />
      <p className='px-1.5 text-xs tracking-[-0.3px] text-(--text)/56'>
        {result ? `Cracked in ${result.crackTimes.offlineSlowHashingXPerSecond.display}.` : 'Pick something a machine will not guess.'}
      </p>
    </PasswordRoot>
  )
}
