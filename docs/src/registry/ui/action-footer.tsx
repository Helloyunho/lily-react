import { cn } from '@/registry/lib/utils'

export function ActionFooter ({ className, children, supporting, sticky = false, ...props }: React.ComponentProps<'div'> & {
  supporting?: React.ReactNode
  sticky?: boolean
}) {
  return (
    <div
      data-slot='action-footer'
      className={cn(
        'lily-action-footer-root flex flex-col gap-3 bg-transparent px-4 pt-4 pb-[max(16px,env(safe-area-inset-bottom))]',
        sticky && 'sticky bottom-0 z-20 bg-(--bg)',
        className
      )}
      {...props}
    >
      {supporting}
      <div className='lily-action-footer-actions flex items-center gap-2 [&>*]:flex-1'>
        {children}
      </div>
    </div>
  )
}
