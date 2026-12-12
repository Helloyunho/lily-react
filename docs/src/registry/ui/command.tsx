import { Command as CommandPrimitive } from 'cmdk'
import { SearchIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'

export function Command ({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot='command'
      className={cn('lily-command-1 flex size-full flex-col overflow-hidden', className)}
      {...props}
    />
  )
}

export function CommandInput ({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot='command-input-wrapper' className='lily-command-input-1 flex items-center gap-2 border-b border-(--text)/8 px-4'>
      <SearchIcon className='lily-command-input-2 size-4.5 shrink-0 text-(--text)/40' aria-hidden='true' />
      <CommandPrimitive.Input
        data-slot='command-input'
        className={cn(
          'lily-command-input-3 h-12 flex-1 bg-transparent text-sm tracking-[-0.39px] outline-none placeholder:text-(--text)/40 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    </div>
  )
}

export function CommandList ({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot='command-list'
      className={cn('lily-command-list-1 max-h-72 overflow-x-hidden overflow-y-auto p-1.5', className)}
      {...props}
    />
  )
}

export function CommandEmpty ({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot='command-empty'
      className={cn('lily-command-empty-1 py-6 text-center text-sm tracking-[-0.39px] text-(--text)/40', className)}
      {...props}
    />
  )
}

export function CommandGroup ({ className, heading, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot='command-group'
      heading={heading}
      className={cn(
        'overflow-hidden [&_[cmdk-group-heading]]:lily-command-group-1 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-[-0.3px] [&_[cmdk-group-heading]]:text-(--text)/56',
        className
      )}
      {...props}
    />
  )
}

export function CommandItem ({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot='command-item'
      className={cn(
        'lily-command-item-1 relative flex cursor-default items-center gap-2 rounded-xl px-3 py-2 text-sm tracking-[-0.39px] outline-none select-none data-[selected=true]:bg-(--text)/8 data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
        className
      )}
      {...props}
    />
  )
}

export function CommandSeparator ({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot='command-separator'
      className={cn('-mx-1.5 my-1.5 h-px bg-(--text)/8', className)}
      {...props}
    />
  )
}
