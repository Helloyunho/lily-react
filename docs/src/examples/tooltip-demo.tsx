import { Button } from '@/registry/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/registry/ui/tooltip'

export default function TooltipDemo () {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant='soft' />}>Hover me</TooltipTrigger>
        <TooltipContent>Add to library</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
