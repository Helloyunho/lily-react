import { NavLink } from 'react-router'
import { cn } from '@/registry/lib/utils'
import { docsNav } from './nav'

export function SidebarNav () {
  return (
    <nav className='flex flex-col gap-6'>
      {docsNav.map((section) => (
        <div key={section.title} className='flex flex-col gap-1'>
          <p className='px-3 pb-1 text-xs font-medium tracking-[-0.3px] text-(--text)/40'>{section.title}</p>
          {section.items.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end
              className={({ isActive }) => cn('rounded-xl px-3 py-1.5 text-sm tracking-[-0.39px] transition-colors duration-150', isActive ? 'bg-(--text)/8 font-medium text-(--text)' : 'text-(--text)/56 hover:bg-(--text)/5 hover:text-(--text)')}
            >
              {item.title}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )
}
