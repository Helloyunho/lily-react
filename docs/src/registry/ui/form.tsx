import { cloneElement, createContext, useContext, useId } from 'react'
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues
} from 'react-hook-form'
import { cn } from '@/registry/lib/utils'
import { Button } from '@/registry/ui/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/ui/field'

export const Form = FormProvider

type FormFieldContextValue = { name: string }
type FormItemContextValue = { id: string }

const FormFieldContext = createContext<FormFieldContextValue | null>(null)
const FormItemContext = createContext<FormItemContextValue | null>(null)

export function useFormField () {
  const field = useContext(FormFieldContext)
  const item = useContext(FormItemContext)
  const { getFieldState } = useFormContext()
  const formState = useFormState({ name: field?.name })

  if (!field || !item) throw new Error('useFormField must be used within <FormField> and <FormItem>')

  const state = getFieldState(field.name, formState)
  return {
    id: item.id,
    name: field.name,
    formItemId: `${item.id}-form-item`,
    formDescriptionId: `${item.id}-form-item-description`,
    formMessageId: `${item.id}-form-item-message`,
    ...state
  }
}

export function FormField<TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> (props: ControllerProps<TFieldValues, TName>) {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

// Wraps `Field` and provides the ids used by the label / control / description.
export function FormItem ({ className, ...props }: React.ComponentProps<typeof Field>) {
  const id = useId()
  return (
    <FormItemContext.Provider value={{ id }}>
      <Field data-slot='form-item' className={className} {...props} />
    </FormItemContext.Provider>
  )
}

export function FormLabel ({ className, ...props }: React.ComponentProps<typeof FieldLabel>) {
  const { error, formItemId } = useFormField()
  return (
    <FieldLabel
      data-slot='form-label'
      data-error={!!error}
      htmlFor={formItemId}
      className={cn('lily-form-label-1 data-[error=true]:text-red-600 dark:data-[error=true]:text-red-400', className)}
      {...props}
    />
  )
}

// Passes the ids / aria attributes to its single child (the input element).
export function FormControl ({ children }: { children: React.ReactElement<Record<string, unknown>> }) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField()
  return cloneElement(children, {
    id: formItemId,
    'aria-describedby': error ? `${formDescriptionId} ${formMessageId}` : formDescriptionId,
    'aria-invalid': !!error,
    ...children.props
  })
}

export function FormDescription ({ className, ...props }: React.ComponentProps<typeof FieldDescription>) {
  const { formDescriptionId } = useFormField()
  return <FieldDescription data-slot='form-description' id={formDescriptionId} className={className} {...props} />
}

export function FormFieldErrors ({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { error, formMessageId } = useFormField()
  const messages = error?.message ? [error.message] : []
  return (
    <div
      data-slot='form-field-errors'
      id={formMessageId}
      className={cn('lily-form-field-errors-1 flex flex-col gap-1 empty:hidden', className)}
      {...props}
    >
      {children ?? messages.map((message) => <FieldError key={message}>{message}</FieldError>)}
    </div>
  )
}

export function FormButton ({ type = 'submit', ...props }: React.ComponentProps<typeof Button>) {
  return <Button type={type} {...props} />
}
