import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { TooltipProvider } from '@/registry/ui/tooltip'
import { SiteHeader } from './header'
import { SidebarNav } from './sidebar-nav'
import { DocsToc } from './toc'

export function SiteLayout () {
  return (
    <div className='relative z-10 flex min-h-svh flex-col'>
      <SiteHeader />
      <main className='flex flex-1 flex-col'>
        <TooltipProvider>
          <Outlet />
        </TooltipProvider>
      </main>
      <footer className='border-t border-(--text)/8 py-8'>
        <p className='mx-auto max-w-[88rem] px-6 text-sm tracking-[-0.39px] text-(--text)/40 lg:px-8'>
          A React port of <a className='underline underline-offset-4 hover:text-(--text)' href='https://github.com/levish0/lily-svelte' target='_blank' rel='noreferrer'>lily-svelte</a>.
          Built on <Link to='/docs' className='underline underline-offset-4 hover:text-(--text)'>Base UI</Link> and Tailwind.
        </p>
      </footer>
      <ScrollRestoration />
    </div>
  )
}

export function DocsLayout () {
  const { pathname } = useLocation()
  return (
    <div className='mx-auto flex w-full max-w-[88rem] flex-1 gap-8 px-6 lg:px-8'>
      <aside className='no-scrollbar sticky top-14 hidden h-[calc(100svh-3.5rem)] w-60 shrink-0 overflow-y-auto [mask-image:linear-gradient(to_bottom,transparent,#000_2.5rem,#000_calc(100%-3.5rem),transparent)] py-10 md:block'>
        <SidebarNav />
      </aside>
      <div className='min-w-0 flex-1 py-10'>
        <Outlet />
      </div>
      <aside className='sticky top-14 hidden h-[calc(100svh-3.5rem)] w-52 shrink-0 overflow-y-auto py-10 xl:block'>
        <DocsToc watch={pathname} />
      </aside>
    </div>
  )
}
