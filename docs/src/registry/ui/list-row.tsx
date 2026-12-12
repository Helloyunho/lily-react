import { cn } from '@/registry/lib/utils'

const densities = {
  compact: 'py-2 lily-list-row-compact',
  default: 'py-2.5 lily-list-row-default',
  comfortable: 'py-3 lily-list-row-comfortable'
}

export function ListRow ({ className, title, description, leading, trailing, children, density = 'default', ...props }: Omit<React.ComponentProps<'div'>, 'title'> & {
  title?: React.ReactNode
  description?: React.ReactNode
  leading?: React.ReactNode
  trailing?: React.ReactNode
  density?: 'compact' | 'default' | 'comfortable'
}) {
  return (
    <div data-slot='list-row' className={cn('lily-list-row-root flex w-full items-center gap-3 px-4', densities[density], className)} {...props}>
      {leading && <div className='shrink-0'>{leading}</div>}
      <div className='min-w-0 flex-1'>
        {title && <div className='lily-list-row-title text-base leading-normal font-medium'>{title}</div>}
        {description && <div className='lily-list-row-description mt-1 text-sm text-(--text)/56'>{description}</div>}
        {children}
      </div>
      {trailing && <div className='shrink-0'>{trailing}</div>}
    </div>
  )
}
