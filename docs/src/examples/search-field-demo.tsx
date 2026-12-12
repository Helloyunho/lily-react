import { useState } from 'react'
import { SearchField } from '@/registry/ui/search-field'

export default function SearchFieldDemo () {
  const [query, setQuery] = useState('')
  return (
    <div className='w-full max-w-sm space-y-4'>
      <SearchField aria-label='Search services' placeholder='Search services' value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery('')} />
      <p role='status' className='text-sm text-(--text)/56'>{query ? `Searching for ${query}` : 'Enter a service name'}</p>
    </div>
  )
}
