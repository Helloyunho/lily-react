import { Dialog as SheetPrimitive } from '@base-ui/react/dialog'
import { XIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'

export type SheetSide = 'top' | 'right' | 'bottom' | 'left'

const sideClasses: Record<SheetSide, string> = {
  right: 'inset-y-0 right-0 h-full w-3/4 max-w-sm rounded-l-3xl data-open:slide-in-from-right data-closed:slide-out-to-right lily-sheet-content-5',
  left: 'inset-y-0 left-0 h-full w-3/4 max-w-sm rounded-r-3xl data-open:slide-in-from-left data-closed:slide-out-to-left lily-sheet-content-6',
  top: 'inset-x-0 top-0 h-auto max-h-[80vh] rounded-b-3xl data-open:slide-in-from-top data-closed:slide-out-to-top lily-sheet-content-7',
  bottom: 'inset-x-0 bottom-0 h-auto max-h-[80vh] rounded-t-3xl data-open:slide-in-from-bottom data-closed:slide-out-to-bottom lily-sheet-content-8'
}

export function Sheet ({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot='sheet' {...props} />
}

export function SheetTrigger ({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot='sheet-trigger' {...props} />
}

export function SheetClose ({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot='sheet-close' {...props} />
}

export function SheetPortal ({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot='sheet-portal' {...props} />
}

export function SheetOverlay ({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot='sheet-overlay'
      className={cn('lily-sheet-overlay-1 fixed inset-0 z-50 bg-black/40 backdrop-blur-sm data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0', className)}
      {...props}
    />
  )
}

export function SheetContent ({ className, side = 'right', showCloseButton = true, showOverlay = true, portalProps, overlayProps, children, ...props }: SheetPrimitive.Popup.Props & {
  side?: SheetSide
  showCloseButton?: boolean
  showOverlay?: boolean
  portalProps?: Omit<SheetPrimitive.Portal.Props, 'children'>
  overlayProps?: SheetPrimitive.Backdrop.Props
}) {
  return (
    <SheetPortal {...portalProps}>
      {showOverlay && <SheetOverlay {...overlayProps} />}
      <SheetPrimitive.Popup
        data-slot='sheet-content'
        data-side={side}
        className={cn(
          'lily-sheet-content-1 fixed z-50 flex flex-col gap-4 bg-(--bg-elevated) p-6 shadow-lg outline-none data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0',
          sideClasses[side],
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot='sheet-close'
            className='lily-sheet-content-2 absolute end-4 top-4 inline-flex size-8 items-center justify-center rounded-xl text-(--text)/40 transition-colors duration-150 hover:bg-(--text)/8 hover:text-(--text) focus-visible:outline-none'
          >
            <XIcon className='lily-sheet-content-3 size-4' aria-hidden='true' />
            <span className='lily-sheet-content-4 sr-only'>Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

export function SheetHeader ({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='sheet-header' className={cn('lily-sheet-header-1 flex flex-col gap-1.5', className)} {...props} />
}

export function SheetFooter ({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='sheet-footer' className={cn('lily-sheet-footer-1 mt-auto flex flex-col gap-2', className)} {...props} />
}

export function SheetTitle ({ className, ...props }: SheetPrimitive.Title.Props) {
  return <SheetPrimitive.Title data-slot='sheet-title' className={cn('lily-sheet-title-1 text-lg font-semibold tracking-[-0.6px]', className)} {...props} />
}

export function SheetDescription ({ className, ...props }: SheetPrimitive.Description.Props) {
  return <SheetPrimitive.Description data-slot='sheet-description' className={cn('lily-sheet-description-1 text-sm leading-[1.6] tracking-[-0.39px] text-(--text)/56', className)} {...props} />
}
