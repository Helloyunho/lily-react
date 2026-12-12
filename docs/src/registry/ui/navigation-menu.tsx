import { NavigationMenu as NavigationMenuPrimitive } from '@base-ui/react/navigation-menu'
import { ChevronDownIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'

export const navigationMenuTriggerStyle = () =>
  'inline-flex h-9 w-max cursor-pointer items-center justify-center gap-1 rounded-2xl px-3 text-sm font-medium tracking-[-0.39px] text-(--text)/72 outline-none transition-colors duration-150 hover:bg-(--text)/8 hover:text-(--text) focus-visible:bg-(--text)/8 data-popup-open:bg-(--text)/8 data-popup-open:text-(--text) disabled:pointer-events-none disabled:opacity-50 lily-navigation-menu-trigger-1'

// Content is always shown through one shared, animated viewport (Base UI's model),
// so the Svelte `viewport={false}` mode has no equivalent here.
export function NavigationMenu ({ className, children, portalProps, ...props }: NavigationMenuPrimitive.Root.Props & {
  portalProps?: NavigationMenuPrimitive.Portal.Props
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot='navigation-menu'
      className={cn('lily-navigation-menu-3 relative flex max-w-max flex-1 items-center justify-center', className)}
      {...props}
    >
      {children}
      <NavigationMenuViewport portalProps={portalProps} />
    </NavigationMenuPrimitive.Root>
  )
}

export function NavigationMenuList ({ className, ...props }: NavigationMenuPrimitive.List.Props) {
  return (
    <NavigationMenuPrimitive.List
      data-slot='navigation-menu-list'
      className={cn('lily-navigation-menu-list-1 flex flex-1 list-none items-center justify-center gap-1', className)}
      {...props}
    />
  )
}

export function NavigationMenuItem ({ className, ...props }: NavigationMenuPrimitive.Item.Props) {
  return (
    <NavigationMenuPrimitive.Item data-slot='navigation-menu-item' className={cn('relative', className)} {...props} />
  )
}

export function NavigationMenuTrigger ({ className, children, ...props }: NavigationMenuPrimitive.Trigger.Props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot='navigation-menu-trigger'
      className={cn(navigationMenuTriggerStyle(), 'group', className)}
      {...props}
    >
      {children}
      <NavigationMenuPrimitive.Icon
        render={<ChevronDownIcon className='lily-navigation-menu-trigger-2 size-3.5 text-(--text)/40 transition-transform duration-200 ease-out group-data-popup-open:rotate-180' aria-hidden='true' />}
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

export function NavigationMenuContent ({ className, ...props }: NavigationMenuPrimitive.Content.Props) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot='navigation-menu-content'
      className={cn('lily-navigation-menu-content-1 w-full p-2 md:w-auto **:data-[slot=navigation-menu-link]:focus:outline-none', className)}
      {...props}
    />
  )
}

export function NavigationMenuLink ({ className, ...props }: NavigationMenuPrimitive.Link.Props) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot='navigation-menu-link'
      className={cn(
        'lily-navigation-menu-link-1 flex flex-col gap-1 rounded-xl px-3 py-2 text-sm tracking-[-0.39px] transition-colors duration-150 outline-none hover:bg-(--text)/8 focus-visible:bg-(--text)/8 data-active:bg-(--text)/8 [&_svg]:size-4 [&_svg]:shrink-0',
        className
      )}
      {...props}
    />
  )
}

export function NavigationMenuViewport ({ className, portalProps, ...props }: NavigationMenuPrimitive.Viewport.Props & {
  portalProps?: NavigationMenuPrimitive.Portal.Props
}) {
  return (
    <NavigationMenuPrimitive.Portal {...portalProps}>
      <NavigationMenuPrimitive.Positioner sideOffset={6} className='lily-navigation-menu-viewport-1 isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-200'>
        <NavigationMenuPrimitive.Popup
          data-slot='navigation-menu-viewport'
          className='lily-navigation-menu-viewport-2 relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) overflow-hidden rounded-2xl bg-(--bg-elevated) shadow-lg transition-[width,height] duration-200 data-ending-style:animate-out data-ending-style:fade-out-0 data-ending-style:zoom-out-95 data-starting-style:animate-in data-starting-style:fade-in-0 data-starting-style:zoom-in-95'
        >
          <NavigationMenuPrimitive.Viewport className={cn('relative size-full overflow-hidden', className)} {...props} />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  )
}
