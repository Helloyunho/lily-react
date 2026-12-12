import { useEffect, useMemo, useState } from 'react'
import { AsYouType, getCountries, getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from 'libphonenumber-js'
import { hasFlag } from 'country-flag-icons'
import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'
import { Button } from '@/registry/ui/button'
import { Popover, PopoverTrigger, PopoverContent } from '@/registry/ui/popover'
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '@/registry/ui/command'
import { ScrollArea } from '@/registry/ui/scroll-area'

export type { CountryCode }

export type Country = { iso2: CountryCode, name: string, dialCode: string }

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' })

export const countries: Country[] = getCountries().map((iso2) => ({
  iso2,
  name: regionNames.of(iso2) ?? iso2,
  dialCode: getCountryCallingCode(iso2)
}))

let flagIcons: Record<string, string> | null = null

async function getFlag (country: CountryCode): Promise<string | null> {
  if (!hasFlag(country)) return null
  flagIcons ??= await import('country-flag-icons/string/3x2')
  return flagIcons[country] ?? null
}

export function Flag ({ country }: { country?: CountryCode | null }) {
  const [svg, setSvg] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    if (!country) {
      setSvg(null)
      return
    }
    getFlag(country).then((flag) => {
      if (!cancelled) setSvg(flag)
    })
    return () => { cancelled = true }
  }, [country])

  return (
    <span
      className='lily-flag-1 flex h-4 w-6 shrink-0 overflow-clip rounded-sm bg-(--text)/12 [&>svg]:h-4! [&>svg]:w-6!'
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  )
}

export function CountrySelector ({ selected, onSelect, disabled = false, order = (a, b) => a.name.localeCompare(b.name) }: {
  selected?: CountryCode | null
  onSelect?: (country: CountryCode) => void
  disabled?: boolean
  order?: (a: Country, b: Country) => number
}) {
  const [open, setOpen] = useState(false)
  const sorted = useMemo(() => [...countries].sort(order), [order])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={(props) => (
          <Button
            {...props}
            type='button'
            variant='soft'
            disabled={disabled}
            className='lily-country-selector-1 shrink-0 gap-1.5 rounded-l-3xl rounded-r-none px-3'
          >
            <Flag country={selected} />
            <ChevronsUpDownIcon className='-me-1 size-4 text-(--text)/40' aria-hidden='true' />
          </Button>
        )}
      />
      <PopoverContent className='lily-country-selector-2 w-[300px] p-0' align='start'>
        <Command>
          <CommandInput placeholder='Search country…' />
          <CommandList>
            <ScrollArea className='lily-country-selector-3 h-72'>
              <CommandEmpty>No country found.</CommandEmpty>
              <CommandGroup>
                {sorted.map((country) => (
                  <CommandItem
                    key={country.iso2}
                    value={`${country.name} ${country.iso2} +${country.dialCode}`}
                    onSelect={() => {
                      onSelect?.(country.iso2)
                      setOpen(false)
                    }}
                  >
                    <Flag country={country.iso2} />
                    <span className='lily-country-selector-4 flex-1 text-sm tracking-[-0.39px]'>{country.name}</span>
                    <span className='lily-country-selector-5 text-sm text-(--text)/40'>+{country.dialCode}</span>
                    <div className='lily-country-selector-6 w-4'>
                      {country.iso2 === selected && <CheckIcon className='lily-country-selector-7 size-4' aria-hidden='true' />}
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </ScrollArea>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export type PhoneDetails = {
  /** E.164, e.g. +14155550123. Empty until the number parses. */
  e164: string
  national: string
  international: string
  valid: boolean
}

export function PhoneInput ({ className, defaultCountry = null, country: countryProp, onCountryChange, value: valueProp, defaultValue = '', onValueChange, onDetailsChange, order, disabled = false, readOnly = false, ...props }: Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'type'> & {
  defaultCountry?: CountryCode | null
  country?: CountryCode | null
  onCountryChange?: (country: CountryCode | null) => void
  /** The typed text (formatted as you type). */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Parsed number details, updated on every change. */
  onDetailsChange?: (details: PhoneDetails) => void
  order?: (a: Country, b: Country) => number
}) {
  const [internalCountry, setInternalCountry] = useState<CountryCode | null>(defaultCountry)
  const [internalValue, setInternalValue] = useState(defaultValue)
  const country = countryProp !== undefined ? countryProp : internalCountry
  const value = valueProp ?? internalValue

  function update (text: string, nextCountry: CountryCode | null) {
    const formatted = new AsYouType(nextCountry ?? undefined).input(text)
    setInternalValue(formatted)
    onValueChange?.(formatted)

    const parsed = parsePhoneNumberFromString(text, nextCountry ?? undefined)
    onDetailsChange?.({
      e164: parsed?.number ?? '',
      national: parsed?.formatNational() ?? '',
      international: parsed?.formatInternational() ?? '',
      valid: parsed?.isValid() ?? false
    })

    // typing a leading +<code> picks the country, like the Svelte version
    if (parsed?.country && parsed.country !== nextCountry) {
      setInternalCountry(parsed.country)
      onCountryChange?.(parsed.country)
    }
  }

  return (
    <div data-slot='phone-input' className='lily-phone-input-1 flex w-full place-items-center'>
      <CountrySelector
        order={order}
        selected={country}
        disabled={disabled}
        onSelect={(next) => {
          setInternalCountry(next)
          onCountryChange?.(next)
          update(value, next)
        }}
      />
      <input
        type='tel'
        value={value}
        disabled={disabled}
        readOnly={readOnly}
        onChange={(e) => update(e.target.value, country)}
        className={cn(
          'lily-phone-input-2 flex h-10 w-full min-w-0 rounded-l-none rounded-r-3xl bg-(--text)/5 px-4 text-sm tracking-[-0.39px] transition-colors duration-150 outline-none placeholder:text-(--text)/40 hover:bg-(--text)/8 focus:bg-(--text)/12 disabled:pointer-events-none disabled:opacity-50 aria-[invalid=true]:text-red-600 dark:aria-[invalid=true]:text-red-400',
          className
        )}
        {...props}
      />
    </div>
  )
}
