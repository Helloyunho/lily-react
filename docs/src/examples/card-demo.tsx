import { Button } from '@/registry/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/registry/ui/card'

export default function CardDemo () {
  return (
    <Card className='w-full max-w-sm'>
      <CardHeader>
        <CardTitle>Upgrade to Pro</CardTitle>
        <CardDescription>Unlock every component and priority support.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className='text-sm leading-[1.6] tracking-[-0.39px] text-(--text)/72'>
          Your trial ends in 7 days. Upgrade now to keep your projects running without interruption.
        </p>
      </CardContent>
      <CardFooter>
        <Button>Upgrade</Button>
        <Button variant='soft'>Maybe later</Button>
      </CardFooter>
    </Card>
  )
}
