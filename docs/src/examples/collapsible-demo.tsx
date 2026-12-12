import { ChevronsUpDownIcon } from 'lucide-react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/registry/ui/collapsible'

const row = 'rounded-2xl bg-(--text)/5 px-4 py-2.5 text-sm tracking-[-0.39px]'

export default function CollapsibleDemo () {
  return (
    <Collapsible className='flex w-full max-w-sm flex-col'>
      <div className='flex flex-col gap-2'>
        <div className='flex items-center justify-between gap-4'>
          <span className='text-sm font-medium tracking-[-0.39px]'>@example starred 3 repositories</span>
          <CollapsibleTrigger className='inline-flex size-8 items-center justify-center rounded-xl text-(--text)/40 transition-colors duration-150 hover:bg-(--text)/8 hover:text-(--text)'>
            <ChevronsUpDownIcon className='size-4' aria-hidden='true' />
          </CollapsibleTrigger>
        </div>
        <div className={row}>@lily/ui</div>
      </div>
      <CollapsibleContent>
        <div className='flex flex-col gap-2 pt-2'>
          <div className={row}>facebook/react</div>
          <div className={row}>mui/base-ui</div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
