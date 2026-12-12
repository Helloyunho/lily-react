import type { ComponentProps } from 'react'
import { cn } from '@/registry/lib/utils'
import { Separator } from '@/registry/ui/separator'

export function Field ({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot='field'
      className={cn('flex flex-col gap-2', className)}
      {...props}
    />
  )
}

export function FieldDescription ({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      data-slot='field-description'
      className={cn('text-xs leading-normal tracking-[-0.3px] text-(--text)/56', className)}
      {...props}
    />
  )
}

export function FieldError ({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      data-slot='field-error'
      className={cn('text-xs leading-normal tracking-[-0.3px] text-red-600 dark:text-red-400', className)}
      {...props}
    />
  )
}

export function FieldGroup ({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot='field-group'
      className={cn('flex flex-col gap-5', className)}
      {...props}
    />
  )
}

export function FieldLabel ({ className, ...props }: ComponentProps<'label'>) {
  return (
    <label
      data-slot='field-label'
      className={cn('text-sm font-medium tracking-[-0.39px] select-none', className)}
      {...props}
    />
  )
}

export function FieldSet ({ className, ...props }: ComponentProps<'fieldset'>) {
  return (
    <fieldset
      data-slot='field-set'
      className={cn('flex min-w-0 flex-col gap-5', className)}
      {...props}
    />
  )
}

// a legend sits outside the fieldset's flex flow, so it carries its own bottom margin
export function FieldLegend ({ className, ...props }: ComponentProps<'legend'>) {
  return (
    <legend
      data-slot='field-legend'
      className={cn('mb-3 text-sm font-medium tracking-[-0.39px] select-none', className)}
      {...props}
    />
  )
}

// `-my-2` pulls the rule back in against the parent Field/FieldGroup gap
export function FieldSeparator ({ className, children, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot='field-separator'
      data-content={children ? '' : undefined}
      className={cn('relative -my-2 flex h-5 items-center', className)}
      {...props}
    >
      <Separator className='absolute inset-x-0 top-1/2' />
      {children && (
        <span data-slot='field-separator-content' className='relative mx-auto bg-(--bg) px-2 text-xs tracking-[-0.3px] text-(--text)/56'>
          {children}
        </span>
      )}
    </div>
  )
}
