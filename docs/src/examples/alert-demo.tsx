import { InfoIcon, TriangleAlertIcon } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/registry/ui/alert'

export default function AlertDemo () {
  return (
    <div className='flex w-full max-w-md flex-col gap-3'>
      <Alert>
        <InfoIcon aria-hidden='true' />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>You can add components to your app by copying their source.</AlertDescription>
      </Alert>
      <Alert variant='destructive'>
        <TriangleAlertIcon aria-hidden='true' />
        <AlertTitle>Session expired</AlertTitle>
        <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
      </Alert>
    </div>
  )
}
