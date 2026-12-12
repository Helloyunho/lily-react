import { useState } from 'react'
import { XIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'

export function TagsInput ({ value: valueProp, defaultValue = [], onValueChange, placeholder = 'Add a tag…', maxTags, disabled = false, className }: {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  placeholder?: string
  maxTags?: number
  disabled?: boolean
  className?: string
}) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const [input, setInput] = useState('')
  const value = valueProp ?? internalValue
  const atMax = maxTags !== undefined && value.length >= maxTags

  const setValue = (next: string[]) => {
    setInternalValue(next)
    onValueChange?.(next)
  }

  function addTag () {
    const tag = input.trim()
    if (tag && !atMax && !value.includes(tag)) setValue([...value, tag])
    setInput('')
  }

  function removeTag (index: number) {
    setValue(value.filter((_, i) => i !== index))
  }

  return (
    <div
      data-slot='tags-input'
      className={cn(
        'lily-tags-input-1 flex w-full flex-wrap items-center gap-2 rounded-3xl bg-(--text)/5 px-3 py-2 text-sm transition-colors duration-150',
        !disabled && 'focus-within:bg-(--text)/8',
        disabled && 'lily-tags-input-2 pointer-events-none opacity-50',
        className
      )}
    >
      {value.map((tag, index) => (
        <span
          key={index}
          className='lily-tags-input-3 inline-flex items-center gap-1 rounded-full bg-(--text)/12 py-1 ps-3 pe-1.5 text-xs tracking-[-0.3px] text-(--text)/72'
        >
          {tag}
          <button
            type='button'
            aria-label={`Remove ${tag}`}
            onClick={(e) => {
              e.stopPropagation()
              removeTag(index)
            }}
            className='lily-tags-input-4 inline-flex size-4 cursor-pointer items-center justify-center rounded-full text-(--text)/40 transition-colors duration-100 hover:bg-(--text)/12 hover:text-(--text)'
          >
            <XIcon className='lily-tags-input-5 size-3' aria-hidden='true' />
          </button>
        </span>
      ))}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault()
            addTag()
          } else if (e.key === 'Backspace' && input === '' && value.length) {
            removeTag(value.length - 1)
          }
        }}
        onBlur={addTag}
        disabled={disabled}
        aria-label='Add a tag'
        placeholder={atMax ? '' : placeholder}
        className='lily-tags-input-6 h-7 min-w-24 flex-1 bg-transparent tracking-[-0.39px] outline-none placeholder:text-(--text)/40'
      />
    </div>
  )
}
