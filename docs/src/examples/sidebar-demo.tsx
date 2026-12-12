import { CalendarDaysIcon, HomeIcon, InboxIcon, MegaphoneIcon, PaletteIcon, SearchIcon, SettingsIcon, SparklesIcon } from 'lucide-react'
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from '@/registry/ui/sidebar'

const items = [
  { title: 'Home', icon: HomeIcon, isActive: true },
  { title: 'Inbox', icon: InboxIcon, badge: '12' },
  { title: 'Calendar', icon: CalendarDaysIcon },
  { title: 'Search', icon: SearchIcon },
  { title: 'Settings', icon: SettingsIcon }
]

const projects = [
  { title: 'Design system', icon: PaletteIcon },
  { title: 'Marketing site', icon: MegaphoneIcon }
]

export default function SidebarDemo () {
  return (
    // the `transform` traps the sidebar's `position: fixed` inside the preview box
    <div className='h-[560px] w-full [transform:translateZ(0)] overflow-hidden rounded-3xl border border-(--text)/8'>
      <SidebarProvider className='h-full min-h-full'>
        <Sidebar collapsible='icon' className='h-full'>
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size='lg'>
                  <div className='flex size-8 shrink-0 items-center justify-center rounded-xl bg-(--text) text-(--bg)'>
                    <SparklesIcon className='size-4' aria-hidden='true' />
                  </div>
                  <span className='font-semibold text-(--text)'>lily</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Platform</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton isActive={item.isActive} tooltipContent={item.title} render={<a href='#' />}>
                        <item.icon aria-hidden='true' />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                      {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Projects</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {projects.map((project) => (
                    <SidebarMenuItem key={project.title}>
                      <SidebarMenuButton tooltipContent={project.title} render={<a href='#' />}>
                        <project.icon aria-hidden='true' />
                        <span>{project.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size='lg'>
                  <div className='flex size-8 shrink-0 items-center justify-center rounded-full bg-(--text)/8 text-xs font-medium text-(--text)'>LV</div>
                  <span className='flex min-w-0 flex-col leading-tight'>
                    <span className='truncate font-medium text-(--text)'>Levi</span>
                    <span className='truncate text-xs text-(--text)/40'>levi@example.com</span>
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset className='min-h-0'>
          <header className='flex h-14 shrink-0 items-center gap-2 border-b border-(--text)/8 px-4'>
            <SidebarTrigger className='-ms-1' />
            <span className='text-sm font-medium'>Home</span>
          </header>
          <div className='grid auto-rows-min gap-3 p-4 md:grid-cols-3'>
            <div className='aspect-video rounded-2xl bg-(--text)/5' />
            <div className='aspect-video rounded-2xl bg-(--text)/5' />
            <div className='aspect-video rounded-2xl bg-(--text)/5' />
            <div className='min-h-40 rounded-2xl bg-(--text)/5 md:col-span-3' />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
