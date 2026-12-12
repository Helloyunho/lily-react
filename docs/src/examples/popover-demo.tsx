import { Button } from '@/registry/ui/button'
import { Input } from '@/registry/ui/input'
import { Label } from '@/registry/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/registry/ui/popover'

export default function PopoverDemo () {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant='soft' />}>Open popover</PopoverTrigger>
      <PopoverContent>
        <div className='flex flex-col gap-3'>
          <div className='flex flex-col gap-1'>
            <p className='text-sm font-medium tracking-[-0.39px]'>Dimensions</p>
            <p className='text-xs tracking-[-0.3px] text-(--text)/56'>Set the layout dimensions.</p>
          </div>
          <div className='flex flex-col gap-2'>
            <Label htmlFor='width'>Width</Label>
            <Input id='width' defaultValue='100%' />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
