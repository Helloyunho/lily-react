import { Controller, useForm } from 'react-hook-form'
import { toast } from '@/registry/ui/sonner'
import { Checkbox } from '@/registry/ui/checkbox'
import { FormButton } from '@/registry/ui/form'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/ui/field'

const items = [
  { id: 'recents', label: 'Recents' },
  { id: 'home', label: 'Home' },
  { id: 'downloads', label: 'Downloads' },
  { id: 'documents', label: 'Documents' }
] as const

export default function FormFieldsetDemo () {
  const form = useForm<{ items: string[] }>({ defaultValues: { items: [] } })

  return (
    <form
      className='flex w-full max-w-sm flex-col gap-5'
      onSubmit={form.handleSubmit(
        (values) => toast.success(`Showing ${values.items.join(', ')}`),
        () => toast.error('Please fix the errors in the form.')
      )}
    >
      <Controller
        control={form.control}
        name='items'
        rules={{ validate: (v) => v.length > 0 || 'Pick at least one item.' }}
        render={({ field, fieldState }) => (
          <fieldset className='flex flex-col gap-3'>
            <legend className='text-sm font-medium tracking-[-0.39px]'>Sidebar</legend>
            <FieldDescription>Choose what to show in the sidebar.</FieldDescription>
            {items.map((item) => (
              <Field key={item.id} className='flex-row items-center gap-3'>
                <Checkbox
                  id={`fieldset-${item.id}`}
                  checked={field.value.includes(item.id)}
                  onCheckedChange={(on) => field.onChange(on ? [...field.value, item.id] : field.value.filter((v) => v !== item.id))}
                />
                <FieldLabel htmlFor={`fieldset-${item.id}`} className='font-normal'>{item.label}</FieldLabel>
              </Field>
            ))}
            {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
          </fieldset>
        )}
      />
      <FormButton className='w-fit'>Update</FormButton>
    </form>
  )
}
