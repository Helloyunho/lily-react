import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { cn } from '@/registry/lib/utils'
import { Button, type ButtonSize, type ButtonVariant } from '@/registry/ui/button'

type Orientation = 'horizontal' | 'vertical'
type StepState = 'active' | 'completed' | 'inactive'

type StepperRootState = {
  step: number
  stepCount: number
  setStep: (step: number) => void
  registerStep: (step: number, getTrigger: () => HTMLButtonElement | null) => () => void
  navigate: (direction: 1 | -1) => void
}

const StepperRootContext = createContext<StepperRootState | null>(null)
const StepperNavContext = createContext<{ orientation: Orientation }>({ orientation: 'horizontal' })
const StepperItemContext = createContext<{ step: number, state: StepStateValue, isLast: boolean } | null>(null)

type StepStateValue = StepState

const useStepperRoot = () => {
  const context = useContext(StepperRootContext)
  if (!context) throw new Error('Stepper components must be used within <Stepper>')
  return context
}

const useStepperItem = () => {
  const context = useContext(StepperItemContext)
  if (!context) throw new Error('This component must be used within <StepperItem>')
  return context
}

export function Stepper ({ step: stepProp, defaultStep = 1, onStepChange, children }: {
  step?: number
  defaultStep?: number
  onStepChange?: (step: number) => void
  children?: React.ReactNode
}) {
  const [internalStep, setInternalStep] = useState(defaultStep)
  const step = stepProp ?? internalStep
  const [registered, setRegistered] = useState<number[]>([])
  const triggers = useRef(new Map<number, () => HTMLButtonElement | null>())
  const stepCount = registered.length

  const setStep = useCallback((next: number) => {
    setInternalStep(next)
    onStepChange?.(next)
  }, [onStepChange])

  const registerStep = useCallback((itemStep: number, getTrigger: () => HTMLButtonElement | null) => {
    triggers.current.set(itemStep, getTrigger)
    setRegistered((previous) => previous.includes(itemStep) ? previous : [...previous, itemStep])
    return () => {
      triggers.current.delete(itemStep)
      setRegistered((previous) => previous.filter((value) => value !== itemStep))
    }
  }, [])

  const navigate = useCallback((direction: 1 | -1) => {
    const target = triggers.current.get(step + direction)?.()
    if (!target || target.disabled) return
    setStep(step + direction)
    target.focus()
  }, [step, setStep])

  return (
    <StepperRootContext.Provider value={{ step, stepCount, setStep, registerStep, navigate }}>
      {children}
    </StepperRootContext.Provider>
  )
}

export function StepperNav ({ orientation = 'horizontal', className, ...props }: React.ComponentProps<'div'> & { orientation?: Orientation }) {
  return (
    <StepperNavContext.Provider value={{ orientation }}>
      <div
        data-slot='stepper-nav'
        aria-orientation={orientation}
        data-orientation={orientation}
        className={cn(
          'group/stepper-nav lily-stepper-nav-2 flex',
          orientation === 'horizontal' ? 'flex-row' : 'lily-stepper-nav-1 flex-col gap-2',
          className
        )}
        {...props}
      />
    </StepperNavContext.Provider>
  )
}

/** `step` is the item's 1-based position; items cannot infer it from render order in React. */
export function StepperItem ({ step, className, ...props }: React.ComponentProps<'div'> & { step: number }) {
  const root = useStepperRoot()
  const state: StepState = step < root.step ? 'completed' : step === root.step ? 'active' : 'inactive'
  return (
    <StepperItemContext.Provider value={{ step, state, isLast: step === root.stepCount }}>
      <div
        data-slot='stepper-item'
        data-step={step}
        data-state={state}
        className={cn(
          'group/stepper-item lily-stepper-item-2 relative flex flex-1',
          'lily-stepper-item-1 group-data-[orientation=horizontal]/stepper-nav:flex-col group-data-[orientation=horizontal]/stepper-nav:items-center',
          className
        )}
        {...props}
      />
    </StepperItemContext.Provider>
  )
}

export function StepperTrigger ({ className, disabled = false, onClick, onKeyDown, ...props }: React.ComponentProps<'button'>) {
  const root = useStepperRoot()
  const item = useStepperItem()
  const { orientation } = useContext(StepperNavContext)
  const ref = useRef<HTMLButtonElement | null>(null)
  const { registerStep } = root

  useEffect(() => registerStep(item.step, () => ref.current), [registerStep, item.step])

  return (
    <button
      ref={ref}
      type='button'
      data-slot='stepper-trigger'
      data-state={item.state}
      aria-selected={item.state === 'active'}
      disabled={disabled}
      onClick={(e) => {
        root.setStep(item.step)
        onClick?.(e)
      }}
      onKeyDown={(e) => {
        if (!disabled) {
          const forward = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
          const backward = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'
          if (e.key === forward) {
            if (orientation === 'vertical') e.preventDefault()
            root.navigate(1)
          } else if (e.key === backward) {
            if (orientation === 'vertical') e.preventDefault()
            root.navigate(-1)
          }
        }
        onKeyDown?.(e)
      }}
      className={cn(
        'group/stepper-trigger lily-stepper-trigger-3 z-1 flex cursor-pointer outline-none active:[transform:none]',
        'lily-stepper-trigger-1 group-data-[orientation=horizontal]/stepper-nav:flex-col group-data-[orientation=horizontal]/stepper-nav:items-center group-data-[orientation=horizontal]/stepper-nav:gap-2',
        'lily-stepper-trigger-2 group-data-[orientation=vertical]/stepper-nav:flex-row group-data-[orientation=vertical]/stepper-nav:gap-4',
        className
      )}
      {...props}
    />
  )
}

export function StepperIndicator ({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='stepper-indicator'
      className={cn(
        'lily-stepper-indicator-1 relative z-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-(--text) text-xs font-medium text-(--bg) transition-colors duration-150 outline-none select-none [&_svg]:size-4',
        'lily-stepper-indicator-2 group-data-[state=inactive]/stepper-trigger:bg-(--text)/8 group-data-[state=inactive]/stepper-trigger:text-(--text)/56',
        'group-focus-visible/stepper-trigger:ring-2 group-focus-visible/stepper-trigger:ring-(--text)/24',
        className
      )}
      {...props}
    />
  )
}

export function StepperTitle ({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='stepper-title'
      className={cn(
        'lily-stepper-title-1 text-sm font-medium tracking-[-0.39px]',
        'lily-stepper-title-2 group-data-[orientation=horizontal]/stepper-nav:text-center group-data-[orientation=vertical]/stepper-nav:text-left',
        'group-data-[state=inactive]/stepper-trigger:text-(--text)/56',
        className
      )}
      {...props}
    />
  )
}

export function StepperDescription ({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='stepper-description'
      className={cn(
        'lily-stepper-description-1 text-xs leading-[1.4] tracking-[-0.3px] text-(--text)/40',
        'lily-stepper-description-2 group-data-[orientation=horizontal]/stepper-nav:text-center group-data-[orientation=vertical]/stepper-nav:text-left',
        className
      )}
      {...props}
    />
  )
}

export function StepperSeparator ({ className, ...props }: React.ComponentProps<'div'>) {
  const item = useStepperItem()
  return (
    <div
      data-slot='stepper-separator'
      data-state={item.state}
      className={cn(
        'lily-stepper-separator-1 absolute shrink-0 rounded-full bg-(--text)/12 transition-colors duration-150 data-[state=completed]:bg-(--text)',
        'group-data-[orientation=horizontal]/stepper-nav:top-[13px] group-data-[orientation=horizontal]/stepper-nav:left-[calc(50%+1.125rem)] group-data-[orientation=horizontal]/stepper-nav:h-0.5 group-data-[orientation=horizontal]/stepper-nav:w-[calc(100%-2.25rem)]',
        'group-data-[orientation=vertical]/stepper-nav:top-[calc(1.75rem+0.5rem)] group-data-[orientation=vertical]/stepper-nav:left-[13px] group-data-[orientation=vertical]/stepper-nav:h-[calc(100%-2.25rem)] group-data-[orientation=vertical]/stepper-nav:w-0.5',
        item.isLast && 'hidden',
        className
      )}
      {...props}
    />
  )
}

type StepperButtonProps = Omit<React.ComponentProps<typeof Button>, 'variant' | 'size'> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function StepperNext ({ disabled = false, variant = 'solid', size = 'default', onClick, ...props }: StepperButtonProps) {
  const { step, stepCount, setStep } = useStepperRoot()
  return (
    <Button
      data-slot='stepper-next'
      variant={variant}
      size={size}
      disabled={disabled || stepCount <= step}
      onClick={(e) => {
        setStep(step + 1)
        onClick?.(e as never)
      }}
      {...props}
    />
  )
}

export function StepperPrevious ({ disabled = false, variant = 'ghost', size = 'default', onClick, ...props }: StepperButtonProps) {
  const { step, setStep } = useStepperRoot()
  return (
    <Button
      data-slot='stepper-previous'
      variant={variant}
      size={size}
      disabled={disabled || step <= 1}
      onClick={(e) => {
        setStep(step - 1)
        onClick?.(e as never)
      }}
      {...props}
    />
  )
}
