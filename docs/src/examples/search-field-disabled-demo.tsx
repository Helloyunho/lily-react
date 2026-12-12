import { SearchField } from '@/registry/ui/search-field'

export default function SearchFieldDisabledDemo () {
  return (
    <div className='w-full max-w-sm'>
      <SearchField aria-label='Unavailable search' placeholder='Search unavailable' disabled />
    </div>
  )
}
