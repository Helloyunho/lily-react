import { useRef, useState } from 'react'
import { SearchIcon, CircleXIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'

export function SearchField ({ className, value: valueProp, defaultValue = '', onChange, disabled, readOnly, clearLabel = 'Clear search', onClear, ref, ...props }: Omit<React.ComponentProps<'input'>, 'type' | 'value' | 'defaultValue'> & {
  value?: string
  defaultValue?: string
  clearLabel?: string
  onClear?: () => void
}) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const value = valueProp ?? internalValue
  const inputRef = useRef<HTMLInputElement | null>(null)

  function clear () {
    if (disabled || readOnly) return
    inputRef.current?.focus()
    setInternalValue('')
    // let consumers reading `onChange` see the cleared value like a typed edit
    if (inputRef.current) {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
      setter?.call(inputRef.current, '')
      inputRef.current.dispatchEvent(new Event('input', { bubbles: true }))
    }
    onClear?.()
  }

  return (
    <div
      data-slot='search-field'
      className={cn(
        'lily-search-field-root flex h-10 w-full items-center gap-2 rounded-3xl bg-(--text)/5 px-4 text-(--text)/56 focus-within:bg-(--text)/8',
        disabled && 'opacity-40',
        className
      )}
    >
      <SearchIcon className='lily-search-field-icon size-4 shrink-0' aria-hidden='true' />
      <input
        ref={(node) => {
          inputRef.current = node
          if (typeof ref === 'function') ref(node)
          else if (ref) ref.current = node
        }}
        type='search'
        value={value}
        onChange={(e) => {
          setInternalValue(e.target.value)
          onChange?.(e)
        }}
        disabled={disabled}
        readOnly={readOnly}
        className='lily-search-field-input w-full min-w-0 border-0 bg-transparent text-sm text-(--text) outline-none placeholder:text-(--text)/40 [&::-webkit-search-cancel-button]:appearance-none'
        {...props}
      />
      {value && !disabled && !readOnly && (
        <button
          type='button'
          aria-label={clearLabel}
          onClick={clear}
          className='lily-search-field-clear flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-(--text)/40 outline-none focus-visible:ring-2 focus-visible:ring-(--text)/40'
        >
          <CircleXIcon className='size-full' aria-hidden='true' />
        </button>
      )}
    </div>
  )
}
