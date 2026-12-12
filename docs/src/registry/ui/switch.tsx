import { Switch as SwitchPrimitive } from '@base-ui/react/switch'
import { cn } from '@/registry/lib/utils'

export function Switch ({ className, ...props }: Omit<SwitchPrimitive.Root.Props, 'children'>) {
  return (
    <SwitchPrimitive.Root
      data-slot='switch'
      className={cn(
        'peer lily-switch-2 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-150 outline-none data-checked:bg-(--text) data-unchecked:bg-(--text)/16 data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot='switch-thumb'
        className='lily-switch-1 pointer-events-none block size-5 rounded-full bg-(--bg) shadow-sm ring-0 transition-transform duration-150 data-checked:translate-x-5 data-unchecked:translate-x-0'
      />
    </SwitchPrimitive.Root>
  )
}
