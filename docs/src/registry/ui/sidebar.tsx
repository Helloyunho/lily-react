import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useRender } from '@base-ui/react/use-render'
import { mergeProps } from '@base-ui/react/merge-props'
import { PanelLeftIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'
import { useIsMobile } from '@/registry/lib/use-mobile'
import { Input } from '@/registry/ui/input'
import { Separator } from '@/registry/ui/separator'
import { Skeleton } from '@/registry/ui/skeleton'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/registry/ui/sheet'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/registry/ui/tooltip'

const SIDEBAR_COOKIE_NAME = 'sidebar_state'
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = '16rem'
const SIDEBAR_WIDTH_MOBILE = '18rem'
const SIDEBAR_WIDTH_ICON = '3.75rem'
const SIDEBAR_KEYBOARD_SHORTCUT = 'b'

type SidebarContextValue = {
  state: 'expanded' | 'collapsed'
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggle: () => void
}

const SidebarContext = createContext<SidebarContextValue | null>(null)

export function useSidebar () {
  const context = useContext(SidebarContext)
  if (!context) throw new Error('useSidebar must be used within <SidebarProvider>')
  return context
}

export function SidebarProvider ({ defaultOpen = true, open: openProp, onOpenChange, className, style, children, ...props }: React.ComponentProps<'div'> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = useState(false)
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const open = openProp ?? internalOpen

  const setOpen = useCallback((value: boolean) => {
    setInternalOpen(value)
    onOpenChange?.(value)
    // keeps the sidebar state across visits
    document.cookie = `${SIDEBAR_COOKIE_NAME}=${value}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
  }, [onOpenChange])

  const toggle = useCallback(() => {
    if (isMobile) setOpenMobile((previous) => !previous)
    else setOpen(!open)
  }, [isMobile, open, setOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === SIDEBAR_KEYBOARD_SHORTCUT && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        toggle()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggle])

  const value = useMemo<SidebarContextValue>(() => ({
    state: open ? 'expanded' : 'collapsed',
    open,
    setOpen,
    openMobile,
    setOpenMobile,
    isMobile,
    toggle
  }), [open, setOpen, openMobile, isMobile, toggle])

  return (
    <SidebarContext.Provider value={value}>
      <TooltipProvider delay={0}>
        <div
          data-slot='sidebar-wrapper'
          style={{ '--sidebar-width': SIDEBAR_WIDTH, '--sidebar-width-icon': SIDEBAR_WIDTH_ICON, ...style } as React.CSSProperties}
          className={cn('group/sidebar-wrapper lily-sidebar-provider-1 flex min-h-svh w-full has-data-[variant=inset]:bg-(--bg)', className)}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  )
}

export function Sidebar ({ side = 'left', variant = 'sidebar', collapsible = 'offcanvas', className, children, ...props }: React.ComponentProps<'div'> & {
  side?: 'left' | 'right'
  variant?: 'sidebar' | 'floating' | 'inset'
  collapsible?: 'offcanvas' | 'icon' | 'none'
}) {
  const sidebar = useSidebar()

  if (collapsible === 'none') {
    return (
      <div className={cn('lily-sidebar-1 flex h-full w-(--sidebar-width) flex-col bg-(--bg) text-(--text)', className)} {...props}>
        {children}
      </div>
    )
  }

  if (sidebar.isMobile) {
    return (
      <Sheet open={sidebar.openMobile} onOpenChange={(value) => sidebar.setOpenMobile(value)}>
        <SheetContent
          data-sidebar='sidebar'
          data-slot='sidebar'
          data-mobile='true'
          showCloseButton={false}
          side={side}
          className={cn('lily-sidebar-2 w-(--sidebar-width) gap-0 bg-(--bg) p-0 text-(--text)', className)}
          style={{ '--sidebar-width': SIDEBAR_WIDTH_MOBILE } as React.CSSProperties}
        >
          <SheetHeader className='lily-sidebar-3 sr-only'>
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className='lily-sidebar-4 flex h-full w-full flex-col'>{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <div
      className='group peer lily-sidebar-10 hidden text-(--text) md:block'
      data-state={sidebar.state}
      data-collapsible={sidebar.state === 'collapsed' ? collapsible : ''}
      data-variant={variant}
      data-side={side}
      data-slot='sidebar'
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot='sidebar-gap'
        className={cn(
          'lily-sidebar-5 relative w-(--sidebar-width) bg-transparent transition-[width] duration-200',
          'group-data-[collapsible=offcanvas]:w-0',
          'group-data-[side=right]:rotate-180',
          variant === 'floating' || variant === 'inset'
            ? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon)'
        )}
      />
      <div
        data-slot='sidebar-container'
        className={cn(
          'lily-sidebar-6 fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 md:flex',
          side === 'left'
            ? 'start-0 group-data-[collapsible=offcanvas]:start-[calc(var(--sidebar-width)*-1)]'
            : 'end-0 group-data-[collapsible=offcanvas]:end-[calc(var(--sidebar-width)*-1)]',
          // Adjust the padding for floating and inset variants.
          variant === 'floating' || variant === 'inset'
            ? 'lily-sidebar-7 p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]'
            : 'lily-sidebar-8 border-(--text)/8 group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-e group-data-[side=right]:border-s',
          className
        )}
        {...props}
      >
        <div
          data-sidebar='sidebar'
          data-slot='sidebar-inner'
          className='lily-sidebar-9 flex size-full flex-col bg-(--bg) group-data-[variant=floating]:rounded-3xl group-data-[variant=floating]:border group-data-[variant=floating]:border-(--text)/8 group-data-[variant=floating]:bg-(--bg-elevated) group-data-[variant=floating]:shadow-sm'
        >
          {children}
        </div>
      </div>
    </div>
  )
}

export function SidebarTrigger ({ className, onClick, children, ...props }: React.ComponentProps<'button'>) {
  const { toggle } = useSidebar()
  return (
    <button
      data-sidebar='trigger'
      data-slot='sidebar-trigger'
      type='button'
      className={cn(
        'lily-sidebar-trigger-1 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-xl text-(--text)/40 transition-colors duration-150 outline-none hover:bg-(--text)/5 hover:text-(--text)',
        className
      )}
      onClick={(e) => {
        onClick?.(e)
        toggle()
      }}
      {...props}
    >
      {children ?? <PanelLeftIcon className='lily-sidebar-trigger-2 size-4.5' aria-hidden='true' />}
      <span className='lily-sidebar-trigger-3 sr-only'>Toggle Sidebar</span>
    </button>
  )
}

export function SidebarRail ({ className, ...props }: React.ComponentProps<'button'>) {
  const { toggle } = useSidebar()
  return (
    <button
      data-sidebar='rail'
      data-slot='sidebar-rail'
      aria-label='Toggle Sidebar'
      tabIndex={-1}
      onClick={() => toggle()}
      title='Toggle Sidebar'
      className={cn(
        'lily-sidebar-rail-1 absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-(--text)/8 sm:flex',
        'in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize',
        '[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize',
        'group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-(--bg)',
        '[[data-side=left][data-collapsible=offcanvas]_&]:-right-2',
        '[[data-side=right][data-collapsible=offcanvas]_&]:-left-2',
        className
      )}
      {...props}
    />
  )
}

export function SidebarInset ({ className, ...props }: React.ComponentProps<'main'>) {
  return (
    <main
      data-slot='sidebar-inset'
      className={cn(
        'lily-sidebar-inset-1 relative flex w-full flex-1 flex-col bg-(--bg) peer-data-[variant=inset]:bg-(--bg-elevated) md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ms-0 md:peer-data-[variant=inset]:rounded-3xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ms-2',
        className
      )}
      {...props}
    />
  )
}

export function SidebarInput ({ className, ...props }: React.ComponentProps<typeof Input>) {
  return <Input data-slot='sidebar-input' data-sidebar='input' className={cn('lily-sidebar-input-1 h-9 w-full', className)} {...props} />
}

export function SidebarHeader ({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='sidebar-header' data-sidebar='header' className={cn('lily-sidebar-header-1 flex flex-col gap-2 p-3', className)} {...props} />
}

export function SidebarFooter ({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='sidebar-footer' data-sidebar='footer' className={cn('lily-sidebar-footer-1 flex flex-col gap-2 p-3', className)} {...props} />
}

export function SidebarSeparator ({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return <Separator data-slot='sidebar-separator' data-sidebar='separator' className={cn('lily-sidebar-separator-1 mx-3 w-auto', className)} {...props} />
}

export function SidebarContent ({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='sidebar-content'
      data-sidebar='content'
      className={cn('lily-sidebar-content-1 flex min-h-0 flex-1 flex-col gap-1 overflow-auto group-data-[collapsible=icon]:overflow-hidden', className)}
      {...props}
    />
  )
}

export function SidebarGroup ({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='sidebar-group' data-sidebar='group' className={cn('lily-sidebar-group-1 relative flex w-full min-w-0 flex-col p-3', className)} {...props} />
}

export function SidebarGroupLabel ({ className, render, ...props }: useRender.ComponentProps<'div'>) {
  return useRender({
    defaultTagName: 'div',
    render,
    props: mergeProps<'div'>({
      className: cn(
        'flex h-8 shrink-0 items-center rounded-xl px-3 text-xs font-medium tracking-[-0.3px] text-(--text)/40 outline-none transition-[margin,opacity] duration-200 group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 [&>svg]:size-4 [&>svg]:shrink-0 lily-sidebar-group-label-1',
        className
      ),
      'data-slot': 'sidebar-group-label',
      'data-sidebar': 'group-label'
    } as React.ComponentProps<'div'>, props)
  })
}

export function SidebarGroupAction ({ className, render, ...props }: useRender.ComponentProps<'button'>) {
  return useRender({
    defaultTagName: 'button',
    render,
    props: mergeProps<'button'>({
      className: cn(
        'absolute end-4 top-4 flex aspect-square w-5 cursor-pointer items-center justify-center rounded-md p-0 text-(--text)/40 outline-none transition-colors duration-150 hover:bg-(--text)/8 hover:text-(--text) group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0 lily-sidebar-group-action-1',
        className
      ),
      'data-slot': 'sidebar-group-action',
      'data-sidebar': 'group-action'
    } as React.ComponentProps<'button'>, props)
  })
}

export function SidebarGroupContent ({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='sidebar-group-content' data-sidebar='group-content' className={cn('lily-sidebar-group-content-1 w-full text-sm', className)} {...props} />
}

export function SidebarMenu ({ className, ...props }: React.ComponentProps<'ul'>) {
  return <ul data-slot='sidebar-menu' data-sidebar='menu' className={cn('lily-sidebar-menu-1 flex w-full min-w-0 flex-col gap-1', className)} {...props} />
}

export function SidebarMenuItem ({ className, ...props }: React.ComponentProps<'li'>) {
  return <li data-slot='sidebar-menu-item' data-sidebar='menu-item' className={cn('group/menu-item lily-sidebar-menu-item-1 relative', className)} {...props} />
}

export type SidebarMenuButtonVariant = 'default' | 'outline'
export type SidebarMenuButtonSize = 'default' | 'sm' | 'lg'

const menuButtonVariants: Record<SidebarMenuButtonVariant, string> = {
  default: '',
  outline: 'border border-(--text)/8 bg-(--bg-elevated) lily-sidebar-menu-button-1'
}

const menuButtonSizes: Record<SidebarMenuButtonSize, string> = {
  default: 'h-9 text-sm lily-sidebar-menu-button-2',
  sm: 'h-8 text-xs lily-sidebar-menu-button-3',
  lg: 'h-12 text-sm group-data-[collapsible=icon]:p-0! lily-sidebar-menu-button-4'
}

export const sidebarMenuButtonVariants = ({ variant = 'default', size = 'default' }: { variant?: SidebarMenuButtonVariant, size?: SidebarMenuButtonSize } = {}) =>
  cn(
    'peer/menu-button group/menu-button flex w-full cursor-pointer items-center gap-2.5 overflow-hidden rounded-xl px-3 text-left tracking-[-0.39px] text-(--text)/56 outline-none transition-[width,height,padding,color,background-color] duration-200 select-none hover:bg-(--text)/5 hover:text-(--text) focus-visible:bg-(--text)/5 focus-visible:text-(--text) disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:bg-(--text)/8 data-active:font-medium data-active:text-(--text) data-popup-open:hover:bg-(--text)/5 group-has-data-[sidebar=menu-action]/menu-item:pe-8 group-data-[collapsible=icon]:size-9! group-data-[collapsible=icon]:p-2.5! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 lily-sidebar-menu-button-5',
    menuButtonVariants[variant],
    menuButtonSizes[size]
  )

export function SidebarMenuButton ({ className, variant = 'default', size = 'default', isActive = false, tooltipContent, tooltipContentProps, render, ...props }: useRender.ComponentProps<'button'> & {
  isActive?: boolean
  variant?: SidebarMenuButtonVariant
  size?: SidebarMenuButtonSize
  tooltipContent?: React.ReactNode
  tooltipContentProps?: React.ComponentProps<typeof TooltipContent>
}) {
  const sidebar = useSidebar()

  const button = useRender({
    defaultTagName: 'button',
    render: tooltipContent ? <TooltipTrigger render={render ?? <button />} /> : render,
    props: mergeProps<'button'>({
      className: cn(sidebarMenuButtonVariants({ variant, size }), className),
      'data-slot': 'sidebar-menu-button',
      'data-sidebar': 'menu-button',
      'data-size': size,
      'data-active': isActive || undefined
    } as React.ComponentProps<'button'>, props)
  })

  if (!tooltipContent) return button

  return (
    <Tooltip disabled={sidebar.state !== 'collapsed' || sidebar.isMobile}>
      {button}
      <TooltipContent side='right' {...tooltipContentProps}>
        {tooltipContent}
      </TooltipContent>
    </Tooltip>
  )
}

export function SidebarMenuAction ({ className, showOnHover = false, render, ...props }: useRender.ComponentProps<'button'> & { showOnHover?: boolean }) {
  return useRender({
    defaultTagName: 'button',
    render,
    props: mergeProps<'button'>({
      className: cn(
        'absolute end-2 flex aspect-square w-5 cursor-pointer items-center justify-center rounded-md p-0 text-(--text)/40 outline-none transition-colors duration-150 peer-hover/menu-button:text-(--text) hover:bg-(--text)/8 hover:text-(--text) group-data-[collapsible=icon]:hidden peer-data-[size=default]/menu-button:top-2 peer-data-[size=lg]/menu-button:top-3.5 peer-data-[size=sm]/menu-button:top-1.5 after:absolute after:-inset-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0 lily-sidebar-menu-action-1',
        showOnHover && 'peer-data-active/menu-button:text-(--text) group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-popup-open:opacity-100 md:opacity-0 lily-sidebar-menu-action-2',
        className
      ),
      'data-slot': 'sidebar-menu-action',
      'data-sidebar': 'menu-action'
    } as React.ComponentProps<'button'>, props)
  })
}

export function SidebarMenuBadge ({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='sidebar-menu-badge'
      data-sidebar='menu-badge'
      className={cn(
        'lily-sidebar-menu-badge-1 pointer-events-none absolute end-2 flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium text-(--text)/56 tabular-nums select-none group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-(--text) peer-data-[size=default]/menu-button:top-2 peer-data-[size=lg]/menu-button:top-3.5 peer-data-[size=sm]/menu-button:top-1.5 peer-data-active/menu-button:text-(--text)',
        className
      )}
      {...props}
    />
  )
}

export function SidebarMenuSkeleton ({ className, showIcon = false, ...props }: React.ComponentProps<'div'> & { showIcon?: boolean }) {
  // Random width between 50% and 90%, stable for the life of the component
  const [width] = useState(() => `${Math.floor(Math.random() * 40) + 50}%`)
  return (
    <div
      data-slot='sidebar-menu-skeleton'
      data-sidebar='menu-skeleton'
      className={cn('lily-sidebar-menu-skeleton-1 flex h-9 items-center gap-2.5 rounded-xl px-3', className)}
      {...props}
    >
      {showIcon && <Skeleton className='lily-sidebar-menu-skeleton-2 size-4 rounded-md' data-sidebar='menu-skeleton-icon' />}
      <Skeleton
        className='lily-sidebar-menu-skeleton-3 h-4 max-w-(--skeleton-width) flex-1'
        data-sidebar='menu-skeleton-text'
        style={{ '--skeleton-width': width } as React.CSSProperties}
      />
    </div>
  )
}

export function SidebarMenuSub ({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      data-slot='sidebar-menu-sub'
      data-sidebar='menu-sub'
      className={cn('lily-sidebar-menu-sub-1 mx-4 flex min-w-0 translate-x-px flex-col gap-1 border-s border-(--text)/8 px-2.5 py-0.5 group-data-[collapsible=icon]:hidden', className)}
      {...props}
    />
  )
}

export function SidebarMenuSubItem ({ className, ...props }: React.ComponentProps<'li'>) {
  return <li data-slot='sidebar-menu-sub-item' data-sidebar='menu-sub-item' className={cn('group/menu-sub-item lily-sidebar-menu-sub-item-1 relative', className)} {...props} />
}

export function SidebarMenuSubButton ({ className, size = 'md', isActive = false, render, ...props }: useRender.ComponentProps<'a'> & {
  size?: 'sm' | 'md'
  isActive?: boolean
}) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>({
      className: cn(
        'flex h-8 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-xl px-2.5 tracking-[-0.39px] text-(--text)/56 outline-none transition-colors duration-150 select-none hover:bg-(--text)/5 hover:text-(--text) focus-visible:bg-(--text)/5 focus-visible:text-(--text) disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:bg-(--text)/8 data-active:font-medium data-active:text-(--text) data-[size=md]:text-sm data-[size=sm]:text-xs group-data-[collapsible=icon]:hidden [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 lily-sidebar-menu-sub-button-1',
        className
      ),
      'data-slot': 'sidebar-menu-sub-button',
      'data-sidebar': 'menu-sub-button',
      'data-size': size,
      'data-active': isActive || undefined
    } as React.ComponentProps<'a'>, props)
  })
}
