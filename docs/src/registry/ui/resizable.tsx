import { Group, Panel, Separator } from 'react-resizable-panels'
import { EllipsisVerticalIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'

export function ResizablePaneGroup ({ className, ...props }: React.ComponentProps<typeof Group>) {
  return (
    <Group
      data-slot='resizable-pane-group'
      className={cn('lily-resizable-pane-group-1 flex h-full w-full aria-[orientation=vertical]:flex-col', className)}
      {...props}
    />
  )
}

export function ResizablePane ({ ...props }: React.ComponentProps<typeof Panel>) {
  return <Panel data-slot='resizable-pane' {...props} />
}

// a vertical divider (aria-orientation="vertical") sits between side-by-side panes
export function ResizableHandle ({ className, withHandle = false, ...props }: React.ComponentProps<typeof Separator> & { withHandle?: boolean }) {
  return (
    <Separator
      data-slot='resizable-handle'
      className={cn(
        'lily-resizable-handle-1 relative flex w-px items-center justify-center bg-(--text)/12 transition-colors duration-150 outline-none after:absolute after:inset-y-0 after:left-1/2 after:w-2 after:-translate-x-1/2 hover:bg-(--text)/24 focus-visible:bg-(--text)/24 aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-2 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90',
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className='lily-resizable-handle-2 z-10 flex h-5 w-3 items-center justify-center rounded-sm bg-(--bg-elevated) ring-1 ring-(--text)/24'>
          <EllipsisVerticalIcon className='lily-resizable-handle-3 size-3 text-(--text)/40' aria-hidden='true' />
        </div>
      )}
    </Separator>
  )
}
