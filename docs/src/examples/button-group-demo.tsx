import { ButtonGroup, ButtonGroupSeparator } from '@/registry/ui/button-group'
import { Button } from '@/registry/ui/button'

export default function ButtonGroupDemo () {
  return (
    <ButtonGroup>
      <Button variant='soft'>Day</Button>
      <ButtonGroupSeparator />
      <Button variant='soft'>Week</Button>
      <ButtonGroupSeparator />
      <Button variant='soft'>Month</Button>
    </ButtonGroup>
  )
}
