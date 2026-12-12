import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { SearchIcon } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/registry/ui/dialog'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/registry/ui/command'
import { Kbd } from '@/registry/ui/kbd'
import { docsNav } from './nav'

export function SiteSearch () {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <button
        type='button'
        aria-label='Search documentation'
        onClick={() => setOpen(true)}
        className='inline-flex h-9 w-60 items-center gap-2 rounded-xl bg-(--text)/5 px-3 text-sm tracking-[-0.39px] text-(--text)/40 transition-colors duration-150 hover:bg-(--text)/8 lg:w-64'
      >
        <SearchIcon className='size-4' aria-hidden='true' />
        <span className='whitespace-nowrap'>Search documentation…</span>
        <Kbd className='ms-auto'>⌘K</Kbd>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showCloseButton={false} className='gap-0 p-0'>
          <DialogTitle className='sr-only'>Search documentation</DialogTitle>
          <Command className='rounded-2xl bg-transparent'>
            <CommandInput placeholder='Search documentation…' />
            <CommandList className='max-h-80'>
              <CommandEmpty>No results found.</CommandEmpty>
              {docsNav.map((section) => (
                <CommandGroup key={section.title} heading={section.title}>
                  {section.items.map((item) => (
                    <CommandItem
                      key={item.href}
                      value={`${section.title} ${item.title}`}
                      onSelect={() => {
                        setOpen(false)
                        navigate(item.href)
                      }}
                    >
                      {item.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  )
}
