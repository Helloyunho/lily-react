import { createContext, useContext } from 'react'
import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group'
import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { cn } from '@/registry/lib/utils'
import { toggleVariants, type ToggleSize, type ToggleVariant } from '@/registry/ui/toggle'

const ToggleGroupContext = createContext<{ variant?: ToggleVariant, size?: ToggleSize }>({})

export function ToggleGroup ({ className, variant = 'default', size = 'default', ...props }: ToggleGroupPrimitive.Props & {
  variant?: ToggleVariant
  size?: ToggleSize
}) {
  return (
    <ToggleGroupContext.Provider value={{ variant, size }}>
      <ToggleGroupPrimitive
        data-slot='toggle-group'
        className={cn('lily-toggle-group-1 flex w-fit items-center gap-1 data-[orientation=vertical]:flex-col', className)}
        {...props}
      />
    </ToggleGroupContext.Provider>
  )
}

export function ToggleGroupItem ({ className, variant, size, ...props }: TogglePrimitive.Props & {
  variant?: ToggleVariant
  size?: ToggleSize
}) {
  const ctx = useContext(ToggleGroupContext)
  return (
    <TogglePrimitive
      data-slot='toggle-group-item'
      className={cn(
        'lily-toggle-group-item-1 shrink-0 focus-visible:z-10',
        toggleVariants({ variant: ctx.variant ?? variant, size: ctx.size ?? size }),
        className
      )}
      {...props}
    />
  )
}
