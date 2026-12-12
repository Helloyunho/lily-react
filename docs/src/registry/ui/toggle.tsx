import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { cn } from '@/registry/lib/utils'

export type ToggleVariant = 'default' | 'outline'
export type ToggleSize = 'default' | 'sm' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-medium tracking-[-0.39px] text-(--text)/72 outline-none transition-colors duration-150 hover:bg-(--text)/8 hover:text-(--text) data-pressed:bg-(--text)/12 data-pressed:text-(--text) disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 lily-toggle-1'

const variants: Record<ToggleVariant, string> = {
  default: '',
  outline: 'border border-(--text)/12 lily-toggle-2'
}

const sizes: Record<ToggleSize, string> = {
  default: 'h-9 min-w-9 px-2.5 lily-toggle-3',
  sm: 'h-8 min-w-8 px-2 lily-toggle-4',
  lg: 'h-10 min-w-10 px-3 lily-toggle-5'
}

export const toggleVariants = ({ variant = 'default', size = 'default' }: { variant?: ToggleVariant, size?: ToggleSize } = {}) =>
  cn(base, variants[variant], sizes[size])

export function Toggle ({ className, variant = 'default', size = 'default', ...props }: TogglePrimitive.Props & {
  variant?: ToggleVariant
  size?: ToggleSize
}) {
  return (
    <TogglePrimitive
      data-slot='toggle'
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  )
}
