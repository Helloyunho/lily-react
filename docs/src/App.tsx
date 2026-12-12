// import { useState } from 'react'
import { Popover, PopoverTrigger, PopoverContent } from '@/registry/ui/popover'
import { Button } from '@/registry/ui/button'
import { Label } from '@/registry/ui/label'
import { Input } from '@/registry/ui/input'

function App () {
  // const [value, setValue] = useState<string>('daily')
  // console.log(value)

  return (
    <div className='w-full h-screen bg-white flex flex-col gap-4 justify-center items-center'>
      <div className='flex max-w-md flex-col gap-2'>
        <Popover>
          <PopoverTrigger render={({ ...props }) => (
            <Button
              variant='soft' {...props}
            >Open popover
            </Button>
          )}
          />
          <PopoverContent>
            <div className='flex flex-col gap-3'>
              <div className='flex flex-col gap-1'>
                <p className='text-sm font-medium tracking-[-0.39px]'>Dimensions</p>
                <p className='text-xs tracking-[-0.3px] text-(--text)/56'>Set the layout dimensions.</p>
              </div>
              <div className='flex flex-col gap-2'>
                <Label htmlFor='width'>Width</Label>
                <Input id='width' value='100%' readOnly />
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}

export default App
