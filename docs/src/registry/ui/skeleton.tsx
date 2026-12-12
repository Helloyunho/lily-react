import { cn } from '@/registry/lib/utils'

export function Skeleton ({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='skeleton'
      className={cn('lily-skeleton-1 animate-pulse rounded-2xl bg-(--text)/8', className)}
      {...props}
    />
  )
}
