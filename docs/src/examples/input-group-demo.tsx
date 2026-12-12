import { SearchIcon } from 'lucide-react'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/ui/input-group'

export default function InputGroupDemo () {
  return (
    <div className='flex w-full max-w-sm flex-col gap-3'>
      <InputGroup>
        <InputGroupAddon>$</InputGroupAddon>
        <InputGroupInput type='number' placeholder='0.00' />
        <InputGroupAddon align='inline-end'>USD</InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon><SearchIcon aria-hidden='true' /></InputGroupAddon>
        <InputGroupInput placeholder='Search…' />
      </InputGroup>
    </div>
  )
}
