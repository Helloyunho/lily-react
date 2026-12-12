import { useState } from 'react'
import { Password } from '@/registry/ui/password'

export default function PasswordDemo () {
  const [value, setValue] = useState('')
  return (
    <div className='w-full max-w-xs'>
      <Password value={value} onValueChange={setValue} showStrength placeholder='Enter your password' />
    </div>
  )
}
