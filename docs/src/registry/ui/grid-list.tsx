import { cn } from '@/registry/lib/utils'
import { Button } from '@/registry/ui/button'

export function GridList ({ columns = 3, className, style, ...props }: React.ComponentProps<'ul'> & { columns?: 1 | 2 | 3 }) {
  return (
    <ul
      data-slot='grid-list'
      className={cn('lily-grid-list-base grid list-none gap-2 p-0', className)}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, ...style }}
      {...props}
    />
  )
}

export function GridListItem ({ className, media, children, ...props }: Omit<React.ComponentProps<typeof Button>, 'media'> & { media?: React.ReactNode }) {
  return (
    <li className='min-w-0'>
      <Button
        variant='ghost'
        data-slot='grid-list-item'
        className={cn('lily-grid-list-item-base h-auto min-h-0 w-full min-w-0 flex-col gap-2 rounded-2xl bg-(--text)/5 px-3 py-3 text-sm font-medium whitespace-normal', className)}
        {...props}
      >
        {media && <span className='lily-grid-list-media flex size-6 items-center justify-center'>{media}</span>}
        <span>{children}</span>
      </Button>
    </li>
  )
}
