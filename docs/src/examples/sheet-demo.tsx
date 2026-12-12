import { Button } from '@/registry/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/registry/ui/sheet'

export default function SheetDemo () {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant='soft' />}>Open sheet</SheetTrigger>
      <SheetContent side='right'>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>Make changes to your profile, then save.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button />}>Save changes</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
