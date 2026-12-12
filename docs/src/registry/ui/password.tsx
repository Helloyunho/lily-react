import { createContext, useCallback, useContext, useEffect, useId, useMemo, useState } from 'react'
import { ZxcvbnFactory, type Score, type ZxcvbnResult } from '@zxcvbn-ts/core'
import * as zxcvbnCommon from '@zxcvbn-ts/language-common'
import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'
import { Input } from '@/registry/ui/input'

/** zxcvbn's own 0–4 scale. */
export type PasswordScore = Score

export const PASSWORD_STRENGTH_LABELS = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong']

// weak → strong: red → amber → lime → green
export const PASSWORD_STRENGTH_COLORS = ['bg-red-500', 'bg-red-500', 'bg-amber-500', 'bg-lime-500', 'bg-green-500']

// the dictionaries are large, so the estimator is built once, on first use
let estimator: ZxcvbnFactory | null = null
function getEstimator () {
  estimator ??= new ZxcvbnFactory({
    dictionary: { ...zxcvbnCommon.dictionary },
    graphs: zxcvbnCommon.adjacencyGraphs
  })
  return estimator
}

type PasswordState = {
  id: string
  value: string
  setValue: (value: string) => void
  visible: boolean
  toggleVisibility: () => void
  result: ZxcvbnResult | null
  score: PasswordScore | null
  meetsMinScore: boolean
  addScoreReader: () => () => void
}

const PasswordContext = createContext<PasswordState | null>(null)

const usePasswordRoot = () => {
  const context = useContext(PasswordContext)
  if (!context) throw new Error('Password parts must be used within <PasswordRoot>')
  return context
}

export function PasswordRoot ({ id, value: valueProp, defaultValue = '', onValueChange, onResultChange, minScore, className, children, ...props }: Omit<React.ComponentProps<'div'>, 'children'> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** The full zxcvbn result, for form validation. */
  onResultChange?: (result: ZxcvbnResult | null) => void
  /** Marks the input invalid until the score reaches this. */
  minScore?: PasswordScore
  children?: React.ReactNode
}) {
  const generatedId = useId()
  const [internalValue, setInternalValue] = useState(defaultValue)
  const [visible, setVisible] = useState(false)
  const [readers, setReaders] = useState(0)
  const value = valueProp ?? internalValue

  // zxcvbn is expensive, so it only runs once something actually asks for a score
  const scored = readers > 0 || minScore !== undefined
  const result = useMemo(() => (scored && value ? getEstimator().check(value) : null), [scored, value])
  const score = result?.score ?? null

  useEffect(() => {
    onResultChange?.(result)
  }, [result, onResultChange])

  // stable identity, or the Strength effect would re-register on every render
  const addScoreReader = useCallback(() => {
    setReaders((previous) => previous + 1)
    return () => setReaders((previous) => previous - 1)
  }, [])

  const state: PasswordState = {
    id: id ?? generatedId,
    value,
    setValue: (next) => {
      setInternalValue(next)
      onValueChange?.(next)
    },
    visible,
    toggleVisibility: () => setVisible((previous) => !previous),
    result,
    score,
    meetsMinScore: minScore === undefined || (score ?? -1) >= minScore,
    addScoreReader
  }

  return (
    <PasswordContext.Provider value={state}>
      <div data-slot='password' className={cn('lily-password-root-1 flex flex-col gap-2', className)} {...props}>
        {children}
      </div>
    </PasswordContext.Provider>
  )
}

// `pe-11` leaves room for PasswordToggleVisibility, which is positioned over the input
export function PasswordInput ({ className, ...props }: Omit<React.ComponentProps<'input'>, 'type' | 'value' | 'defaultValue'>) {
  const root = usePasswordRoot()
  return (
    <Input
      id={root.id}
      type={root.visible ? 'text' : 'password'}
      value={root.value}
      onChange={(e) => root.setValue(e.target.value)}
      data-slot='password-input'
      aria-invalid={root.meetsMinScore ? undefined : true}
      className={cn('pe-11', className)}
      {...props}
    />
  )
}

export function PasswordToggleVisibility ({ className, children, ...props }: React.ComponentProps<'button'>) {
  const root = usePasswordRoot()
  return (
    <button
      type='button'
      data-slot='password-toggle-visibility'
      aria-label={root.visible ? 'Hide password' : 'Show password'}
      aria-pressed={root.visible}
      onClick={() => root.toggleVisibility()}
      className={cn(
        'lily-password-toggle-visibility-1 inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-(--text)/40 transition-colors duration-150 hover:bg-(--text)/8 hover:text-(--text)/72 focus-visible:outline-none',
        className
      )}
      {...props}
    >
      {children ?? (root.visible
        ? <EyeOffIcon className='lily-password-toggle-visibility-2 size-4.5' aria-hidden='true' />
        : <EyeIcon className='lily-password-toggle-visibility-2 size-4.5' aria-hidden='true' />)}
    </button>
  )
}

export function PasswordStrength ({ className, labels = PASSWORD_STRENGTH_LABELS, showLabel = true, children }: {
  className?: string
  /** Replaces the built-in labels; must hold five entries, weakest first. */
  labels?: string[]
  /** Drop the label entirely and render the bar alone. */
  showLabel?: boolean
  /** Render your own readout instead of the default label. */
  children?: (state: { score: PasswordScore, label: string | null }) => React.ReactNode
}) {
  const { score, addScoreReader } = usePasswordRoot()
  // registering is what switches scoring on for this root
  useEffect(addScoreReader, [addScoreReader])

  if (score === null) return null
  const label = labels[score] ?? null

  return (
    <div data-slot='password-strength' data-score={score} className={cn('lily-password-strength-1 flex items-center gap-3 px-1.5', className)}>
      <div className='lily-password-strength-2 h-1.5 flex-1 overflow-hidden rounded-full bg-(--text)/12'>
        <div
          className={cn('lily-password-strength-3 h-full rounded-full transition-all duration-300 ease-out', PASSWORD_STRENGTH_COLORS[score])}
          style={{ width: `${((score + 1) / 5) * 100}%` }}
        />
      </div>
      {children
        ? children({ score, label })
        : showLabel && <span className='lily-password-strength-4 w-16 shrink-0 text-right text-xs tracking-[-0.3px] text-(--text)/56'>{label}</span>}
    </div>
  )
}

// The composed happy path. Reach for the parts when this layout does not fit.
export function Password ({ value, defaultValue, onValueChange, onResultChange, minScore, showStrength = false, strengthLabels, className, ...props }: Omit<React.ComponentProps<'input'>, 'type' | 'value' | 'defaultValue'> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onResultChange?: (result: ZxcvbnResult | null) => void
  minScore?: PasswordScore
  /** Show the strength meter under the input. */
  showStrength?: boolean
  /** Replaces the built-in strength labels; five entries, weakest first. */
  strengthLabels?: string[]
}) {
  return (
    <PasswordRoot value={value} defaultValue={defaultValue} onValueChange={onValueChange} onResultChange={onResultChange} minScore={minScore}>
      <div className='lily-password-1 relative'>
        <PasswordInput className={className} {...props} />
        <PasswordToggleVisibility className='lily-password-2 absolute end-1.5 top-1/2 -translate-y-1/2' />
      </div>
      {showStrength && <PasswordStrength labels={strengthLabels} />}
    </PasswordRoot>
  )
}
