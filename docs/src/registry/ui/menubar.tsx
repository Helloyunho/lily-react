import { Menubar as MenubarPrimitive } from '@base-ui/react/menubar'
import { Menu as MenuPrimitive } from '@base-ui/react/menu'
import { cn } from '@/registry/lib/utils'

export function Menubar ({ className, ...props }: MenubarPrimitive.Props) {
  return (
    <MenubarPrimitive
      data-slot='menubar'
      className={cn('lily-menubar-1 flex items-center gap-0.5 rounded-2xl bg-(--text)/5 p-1', className)}
      {...props}
    />
  )
}

export function MenubarMenu ({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root {...props} />
}

export function MenubarTrigger ({ className, ...props }: MenuPrimitive.Trigger.Props) {
  return (
    <MenuPrimitive.Trigger
      data-slot='menubar-trigger'
      className={cn(
        'lily-menubar-trigger-1 flex items-center rounded-xl px-3 py-1.5 text-sm font-medium tracking-[-0.39px] transition-colors duration-150 outline-none select-none hover:bg-(--text)/8 data-popup-open:bg-(--text)/12',
        className
      )}
      {...props}
    />
  )
}

export function MenubarContent ({ className, sideOffset = 8, alignOffset = -4, align = 'start', side = 'bottom', portalProps, ...props }: MenuPrimitive.Popup.Props & Pick<MenuPrimitive.Positioner.Props, 'align' | 'alignOffset' | 'side' | 'sideOffset'> & {
  portalProps?: MenuPrimitive.Portal.Props
}) {
  return (
    <MenuPrimitive.Portal {...portalProps}>
      <MenuPrimitive.Positioner className='isolate z-50 outline-none' align={align} alignOffset={alignOffset} side={side} sideOffset={sideOffset}>
        <MenuPrimitive.Popup
          data-slot='menubar-content'
          className={cn(
            'lily-menubar-content-1 z-50 min-w-44 origin-(--transform-origin) overflow-y-auto rounded-2xl bg-(--bg-elevated) p-1.5 shadow-lg outline-none data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95',
            className
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

export function MenubarItem ({ className, variant = 'default', ...props }: MenuPrimitive.Item.Props & {
  variant?: 'default' | 'destructive'
}) {
  return (
    <MenuPrimitive.Item
      data-slot='menubar-item'
      data-variant={variant}
      className={cn(
        'lily-menubar-item-1 relative flex cursor-default items-center gap-2 rounded-xl px-3 py-2 text-sm tracking-[-0.39px] transition-colors duration-150 outline-none select-none data-highlighted:bg-(--text)/8 data-[variant=destructive]:text-red-600 data-[variant=destructive]:data-highlighted:bg-red-500/10 dark:data-[variant=destructive]:text-red-400 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
        className
      )}
      {...props}
    />
  )
}

export function MenubarLabel ({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='menubar-label'
      className={cn('lily-menubar-label-1 px-3 py-1.5 text-xs font-medium tracking-[-0.3px] text-(--text)/56', className)}
      {...props}
    />
  )
}

export function MenubarSeparator ({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot='menubar-separator'
      className={cn('-mx-1.5 my-1.5 h-px bg-(--text)/8', className)}
      {...props}
    />
  )
}

export function MenubarShortcut ({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot='menubar-shortcut'
      className={cn('lily-menubar-shortcut-1 ml-auto text-xs tracking-[-0.3px] text-(--text)/40', className)}
      {...props}
    />
  )
}
