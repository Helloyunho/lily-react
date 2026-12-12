import { useState } from 'react'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '@/registry/ui/command'
import { Kbd } from '@/registry/ui/kbd'

export default function CommandDemo () {
  const [selected, setSelected] = useState('')
  return (
    <div className='w-full max-w-sm'>
      <div className='overflow-hidden rounded-2xl bg-(--bg-elevated) shadow-lg'>
        <Command loop>
          <CommandInput aria-label='Search commands' placeholder='Type a command or search…' />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading='Suggestions'>
              <CommandItem value='calendar' onSelect={() => setSelected('Calendar')}>Calendar</CommandItem>
              <CommandItem value='search-emoji' onSelect={() => setSelected('Search Emoji')}>Search Emoji</CommandItem>
              <CommandItem value='calculator' onSelect={() => setSelected('Calculator')}>Calculator</CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading='Settings'>
              <CommandItem value='profile' onSelect={() => setSelected('Profile')}>Profile</CommandItem>
              <CommandItem value='billing' onSelect={() => setSelected('Billing')}>Billing</CommandItem>
              <CommandItem value='settings' onSelect={() => setSelected('Settings')}>Settings</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
      <div className='mt-3 flex items-center gap-2 text-xs text-(--text)/56'>
        <Kbd>↑</Kbd><Kbd>↓</Kbd> Navigate <Kbd>Enter</Kbd> Select
      </div>
      <p role='status' className='mt-2 min-h-5 text-sm text-(--text)/72'>{selected ? `Selected: ${selected}` : ''}</p>
    </div>
  )
}
