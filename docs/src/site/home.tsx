import { Link } from 'react-router'
import { useEffect, useState } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/registry/ui/alert'
import { Avatar } from '@/registry/ui/avatar'
import { Badge } from '@/registry/ui/badge'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/registry/ui/breadcrumb'
import { Button, buttonVariants } from '@/registry/ui/button'
import { Calendar } from '@/registry/ui/calendar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/ui/card'
import { Checkbox } from '@/registry/ui/checkbox'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/registry/ui/command'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/registry/ui/dialog'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/registry/ui/hover-card'
import { Input } from '@/registry/ui/input'
import { Kbd } from '@/registry/ui/kbd'
import { Label } from '@/registry/ui/label'
import { NumberField } from '@/registry/ui/number-field'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNextButton, PaginationPrevButton } from '@/registry/ui/pagination'
import { Password } from '@/registry/ui/password'
import { Progress } from '@/registry/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/registry/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/registry/ui/select'
import { Skeleton } from '@/registry/ui/skeleton'
import { Slider } from '@/registry/ui/slider'
import { Toaster, toast } from '@/registry/ui/sonner'
import { Spinner } from '@/registry/ui/spinner'
import { Switch } from '@/registry/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/registry/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/ui/tabs'
import { TagsInput } from '@/registry/ui/tags-input'
import { ToggleGroup, ToggleGroupItem } from '@/registry/ui/toggle-group'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/registry/ui/tooltip'

const invoices = [
  { invoice: 'INV001', status: 'Paid', amount: '$250.00' },
  { invoice: 'INV002', status: 'Pending', amount: '$150.00' },
  { invoice: 'INV003', status: 'Unpaid', amount: '$350.00' }
]

function Tile ({ title, description, className, children }: { title: string, description: string, className?: string, children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className={className}>{children}</CardContent>
    </Card>
  )
}

export function Home () {
  const [progress, setProgress] = useState(20)
  const [plan, setPlan] = useState('Pro')
  const [tags, setTags] = useState(['react', 'tailwind'])
  const [qty, setQty] = useState<number | null>(2)
  const [secret, setSecret] = useState('')
  const [date, setDate] = useState<Date | undefined>(new Date())

  useEffect(() => {
    const t = setInterval(() => setProgress((p) => (p >= 100 ? 20 : p + 20)), 1400)
    return () => clearInterval(t)
  }, [])

  return (
    <section className='mx-auto w-full max-w-[88rem] px-4 sm:px-6 lg:px-8'>
      <Toaster />
      <div className='flex flex-col items-center gap-6 pt-20 pb-14 text-center sm:pt-28 sm:pb-20'>
        <Badge>React 19 · Base UI · Tailwind 4</Badge>
        <h1 className='max-w-5xl text-4xl font-semibold tracking-[-1.6px] text-balance sm:text-6xl'>Quiet by design</h1>
        <p className='max-w-2xl text-base leading-[1.6] tracking-[-0.48px] text-balance text-(--text)/56 sm:text-lg'>
          A calm, rounded React component library — one unified style, copy-pasted into your project and yours to own.
        </p>
        <div className='flex flex-wrap items-center justify-center gap-3 pt-2'>
          <Link to='/docs' className={buttonVariants({})}>Get Started</Link>
          <Link to='/docs/components' className={buttonVariants({ variant: 'ghost' })}>Browse Components</Link>
        </div>
      </div>

      <div className='columns-1 gap-4 pb-24 sm:columns-2 lg:columns-3 xl:columns-4 *:mb-4 *:break-inside-avoid'>
        <Tile title='Sign in' description='Email and password fields.' className='flex flex-col gap-3'>
          <div className='flex flex-col gap-2'>
            <Label htmlFor='home-email'>Email</Label>
            <Input id='home-email' type='email' placeholder='you@example.com' />
          </div>
          <div className='flex flex-col gap-2'>
            <Label htmlFor='home-pw'>Password</Label>
            <Password id='home-pw' value={secret} onValueChange={setSecret} placeholder='••••••••' />
          </div>
          <Button className='mt-1 w-full'>Continue</Button>
        </Tile>

        <Tile title='Buttons' description='Action weights and sizes.' className='flex-row flex-wrap items-center gap-2'>
          <Button size='sm'>Default</Button>
          <Button size='sm' variant='ghost'>Ghost</Button>
          <Button size='sm' variant='destructive'>Delete</Button>
        </Tile>

        <Tile title='Settings' description='Switches, select, slider.' className='flex flex-col gap-4'>
          <div className='flex items-center justify-between gap-3'>
            <Label htmlFor='home-sw'>Notifications</Label>
            <Switch id='home-sw' defaultChecked />
          </div>
          <div className='flex items-center justify-between gap-3'>
            <Label>Plan</Label>
            <Select value={plan} onValueChange={(v) => setPlan(v as string)}>
              <SelectTrigger className='w-32'><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value='Free'>Free</SelectItem>
                <SelectItem value='Pro'>Pro</SelectItem>
                <SelectItem value='Team'>Team</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='flex flex-col gap-2'>
            <Label>Volume</Label>
            <Slider defaultValue={[60]} max={100} aria-label='Volume' />
          </div>
        </Tile>

        <Tile title='Badges' description='Compact status labels.' className='flex-row flex-wrap gap-2'>
          <Badge>react</Badge>
          <Badge>typescript</Badge>
          <Badge>tailwind</Badge>
        </Tile>

        <Tile title='Calendar' description='Soft date selection.'>
          <Calendar mode='single' selected={date} onSelect={setDate} />
        </Tile>

        <Tile title='Tabs' description='Navigation between related views.'>
          <Tabs defaultValue='overview'>
            <TabsList>
              <TabsTrigger value='overview'>Overview</TabsTrigger>
              <TabsTrigger value='activity'>Activity</TabsTrigger>
            </TabsList>
            <TabsContent value='overview' className='pt-2 text-sm text-(--text)/56'>A quiet overview.</TabsContent>
            <TabsContent value='activity' className='pt-2 text-sm text-(--text)/56'>Recent activity.</TabsContent>
          </Tabs>
        </Tile>

        <Tile title='Loading' description='Spinner & progress.' className='flex flex-col gap-4'>
          <div className='flex items-center gap-4'>
            <Spinner className='size-5' />
            <Spinner className='size-6 border-[3px]' />
            <span className='text-sm text-(--text)/56'>Working…</span>
          </div>
          <Progress value={progress} />
        </Tile>

        <Tile title='Toggles' description='Checkbox and radio.' className='flex flex-col gap-3'>
          <div className='flex items-center gap-3'>
            <Checkbox id='home-cb' defaultChecked />
            <Label htmlFor='home-cb'>Accept terms</Label>
          </div>
          <RadioGroup defaultValue='comfortable'>
            {['comfortable', 'compact'].map((v) => (
              <div key={v} className='flex items-center gap-3'>
                <RadioGroupItem value={v} id={`home-r-${v}`} />
                <Label htmlFor={`home-r-${v}`} className='capitalize'>{v}</Label>
              </div>
            ))}
          </RadioGroup>
        </Tile>

        <Tile title='Dialog' description='Soft modal surface.'>
          <Dialog>
            <DialogTrigger render={<Button variant='ghost' />}>Delete project</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete project</DialogTitle>
                <DialogDescription>This action cannot be undone. This will permanently delete your project.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button variant='ghost' />}>Cancel</DialogClose>
                <Button variant='destructive'>Delete</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Tile>

        <Tile title='Profile' description='Avatar & hover card.' className='flex-row items-center gap-3'>
          <Avatar src='/favicon.svg' alt='example' />
          <HoverCard>
            <HoverCardTrigger href='https://example.com' target='_blank' rel='noreferrer' className='text-sm font-medium tracking-[-0.39px] underline underline-offset-4'>
              @example
            </HoverCardTrigger>
            <HoverCardContent>
              <div className='flex gap-3'>
                <Avatar src='/favicon.svg' alt='example' />
                <div className='flex flex-col gap-1'>
                  <p className='font-medium'>example</p>
                  <p className='text-xs leading-[1.5] text-(--text)/56'>Building lily — a React component library.</p>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        </Tile>

        <Tile title='Toggle group' description='Choose a text alignment.'>
          <ToggleGroup defaultValue={['center']}>
            <ToggleGroupItem value='left'>Left</ToggleGroupItem>
            <ToggleGroupItem value='center'>Center</ToggleGroupItem>
            <ToggleGroupItem value='right'>Right</ToggleGroupItem>
          </ToggleGroup>
        </Tile>

        <Tile title='Tags input' description='Chips with keyboard editing.'>
          <TagsInput value={tags} onValueChange={setTags} />
        </Tile>

        <Tile title='Table' description='Structured records.'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className='text-right'>Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((row) => (
                <TableRow key={row.invoice}>
                  <TableCell className='font-medium'>{row.invoice}</TableCell>
                  <TableCell>{row.status}</TableCell>
                  <TableCell className='text-right'>{row.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Tile>

        <Tile title='Number field' description='Stepper controls.'>
          <NumberField value={qty} onChange={setQty} min={0} max={10} />
        </Tile>

        <Tile title='Alert' description='Quiet, semantic callouts.'>
          <Alert>
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>Add components by copying their source.</AlertDescription>
          </Alert>
        </Tile>

        <Tile title='Breadcrumb' description='Compact path trail.'>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink href='/'>Home</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink href='/docs'>Docs</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>Card</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Tile>

        <Tile title='Pagination' description='Page through results.'>
          <Pagination count={30} perPage={10} defaultPage={1}>
            {({ pages }) => (
              <PaginationContent>
                <PaginationItem><PaginationPrevButton /></PaginationItem>
                {pages.map((page, i) => (
                  <PaginationItem key={page.type === 'page' ? page.value : `e${i}`}>
                    {page.type === 'ellipsis' ? <PaginationEllipsis /> : <PaginationLink page={page.value} />}
                  </PaginationItem>
                ))}
                <PaginationItem><PaginationNextButton /></PaginationItem>
              </PaginationContent>
            )}
          </Pagination>
        </Tile>

        <Tile title='Notifications' description='Toasts & shortcuts.' className='flex flex-col gap-3'>
          <Tooltip>
            <TooltipTrigger render={<Button variant='ghost' onClick={() => toast('Event created', { description: 'Sunday, December 03 at 9:00 AM' })} />}>
              Show toast
            </TooltipTrigger>
            <TooltipContent>Fires a sonner toast</TooltipContent>
          </Tooltip>
          <div className='flex items-center gap-2 text-sm tracking-[-0.39px] text-(--text)/56'>
            Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search
          </div>
        </Tile>

        <Tile title='Skeleton' description='Calm loading placeholder.' className='flex-row items-center gap-4'>
          <Skeleton className='size-12 rounded-full' />
          <div className='flex flex-col gap-2'>
            <Skeleton className='h-4 w-32' />
            <Skeleton className='h-4 w-20' />
          </div>
        </Tile>

        <Tile title='Command' description='Fast searchable menu.'>
          <div className='overflow-hidden rounded-2xl bg-(--text)/5'>
            <Command>
              <CommandInput placeholder='Search…' aria-label='Search' />
              <CommandList>
                <CommandEmpty>No results.</CommandEmpty>
                <CommandGroup heading='Suggestions'>
                  <CommandItem>Calendar</CommandItem>
                  <CommandItem>Settings</CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </div>
        </Tile>
      </div>
    </section>
  )
}
