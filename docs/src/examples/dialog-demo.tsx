import { Button } from '@/registry/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/registry/ui/dialog'

export default function DialogDemo () {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Open dialog</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete project</DialogTitle>
          <DialogDescription>This action cannot be undone. This will permanently delete your project.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant='soft' />}>Cancel</DialogClose>
          <Button variant='destructive'>Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
