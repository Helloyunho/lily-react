import { createContext, useContext } from 'react'
import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer'
import { cn } from '@/registry/lib/utils'

export type DrawerDirection = 'top' | 'right' | 'bottom' | 'left'

const swipeDirections: Record<DrawerDirection, DrawerPrimitive.Root.Props['swipeDirection']> = {
  bottom: 'down',
  top: 'up',
  left: 'left',
  right: 'right'
}

const DrawerContext = createContext<DrawerDirection>('bottom')

export function Drawer ({ direction = 'bottom', ...props }: Omit<DrawerPrimitive.Root.Props, 'swipeDirection'> & { direction?: DrawerDirection }) {
  return (
    <DrawerContext.Provider value={direction}>
      <DrawerPrimitive.Root data-slot='drawer' swipeDirection={swipeDirections[direction]} {...props} />
    </DrawerContext.Provider>
  )
}

export function DrawerTrigger ({ ...props }: DrawerPrimitive.Trigger.Props) {
  return <DrawerPrimitive.Trigger data-slot='drawer-trigger' {...props} />
}

export function DrawerClose ({ ...props }: DrawerPrimitive.Close.Props) {
  return <DrawerPrimitive.Close data-slot='drawer-close' {...props} />
}

export function DrawerPortal ({ ...props }: DrawerPrimitive.Portal.Props) {
  return <DrawerPrimitive.Portal data-slot='drawer-portal' {...props} />
}

export function DrawerOverlay ({ className, ...props }: DrawerPrimitive.Backdrop.Props) {
  return (
    <DrawerPrimitive.Backdrop
      data-slot='drawer-overlay'
      className={cn('lily-drawer-overlay-1 fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 data-starting-style:opacity-0 data-ending-style:opacity-0', className)}
      {...props}
    />
  )
}

export function DrawerContent ({ className, portalProps, children, ...props }: DrawerPrimitive.Popup.Props & {
  portalProps?: Omit<DrawerPrimitive.Portal.Props, 'children'>
}) {
  const direction = useContext(DrawerContext)
  return (
    <DrawerPortal {...portalProps}>
      <DrawerOverlay />
      <DrawerPrimitive.Viewport>
        <DrawerPrimitive.Popup
          data-slot='drawer-content'
          data-drawer-direction={direction}
          className={cn(
            'group/drawer-content lily-drawer-content-2 fixed z-50 flex h-auto flex-col bg-(--bg-elevated) text-sm shadow-lg outline-none transition-transform duration-300 ease-out',
            'data-[drawer-direction=bottom]:inset-x-0 data-[drawer-direction=bottom]:bottom-0 data-[drawer-direction=bottom]:max-h-[80vh] data-[drawer-direction=bottom]:translate-y-(--drawer-swipe-movement-y) data-[drawer-direction=bottom]:rounded-t-3xl data-[drawer-direction=bottom]:data-starting-style:translate-y-full data-[drawer-direction=bottom]:data-ending-style:translate-y-full',
            'data-[drawer-direction=top]:inset-x-0 data-[drawer-direction=top]:top-0 data-[drawer-direction=top]:max-h-[80vh] data-[drawer-direction=top]:translate-y-(--drawer-swipe-movement-y) data-[drawer-direction=top]:rounded-b-3xl data-[drawer-direction=top]:data-starting-style:-translate-y-full data-[drawer-direction=top]:data-ending-style:-translate-y-full',
            'data-[drawer-direction=right]:inset-y-0 data-[drawer-direction=right]:right-0 data-[drawer-direction=right]:w-3/4 data-[drawer-direction=right]:translate-x-(--drawer-swipe-movement-x) data-[drawer-direction=right]:rounded-l-3xl data-[drawer-direction=right]:sm:max-w-sm data-[drawer-direction=right]:data-starting-style:translate-x-full data-[drawer-direction=right]:data-ending-style:translate-x-full',
            'data-[drawer-direction=left]:inset-y-0 data-[drawer-direction=left]:left-0 data-[drawer-direction=left]:w-3/4 data-[drawer-direction=left]:translate-x-(--drawer-swipe-movement-x) data-[drawer-direction=left]:rounded-r-3xl data-[drawer-direction=left]:sm:max-w-sm data-[drawer-direction=left]:data-starting-style:-translate-x-full data-[drawer-direction=left]:data-ending-style:-translate-x-full',
            className
          )}
          {...props}
        >
          <div className='lily-drawer-content-1 mx-auto mt-3 hidden h-1.5 w-12 shrink-0 rounded-full bg-(--text)/16 group-data-[drawer-direction=bottom]/drawer-content:block' />
          {children}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPortal>
  )
}

export function DrawerHeader ({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='drawer-header'
      className={cn('lily-drawer-header-1 flex flex-col gap-1.5 p-5 group-data-[drawer-direction=bottom]/drawer-content:text-center group-data-[drawer-direction=top]/drawer-content:text-center md:text-left', className)}
      {...props}
    />
  )
}

export function DrawerFooter ({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='drawer-footer' className={cn('lily-drawer-footer-1 mt-auto flex flex-col gap-2 p-5', className)} {...props} />
}

export function DrawerTitle ({ className, ...props }: DrawerPrimitive.Title.Props) {
  return <DrawerPrimitive.Title data-slot='drawer-title' className={cn('lily-drawer-title-1 text-lg font-semibold tracking-[-0.6px]', className)} {...props} />
}

export function DrawerDescription ({ className, ...props }: DrawerPrimitive.Description.Props) {
  return <DrawerPrimitive.Description data-slot='drawer-description' className={cn('lily-drawer-description-1 text-sm leading-[1.6] tracking-[-0.39px] text-(--text)/56', className)} {...props} />
}
