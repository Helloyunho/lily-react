import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/registry/ui/field'
import { Input } from '@/registry/ui/input'

export default function FieldDemo () {
  return (
    <FieldGroup className='w-full max-w-sm'>
      <Field>
        <FieldLabel htmlFor='field-email'>Email</FieldLabel>
        <Input id='field-email' type='email' placeholder='you@example.com' />
        <FieldDescription>We&apos;ll never share your email.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor='field-username'>Username</FieldLabel>
        <Input id='field-username' placeholder='example' aria-invalid='true' />
        <FieldError>This username is already taken.</FieldError>
      </Field>
    </FieldGroup>
  )
}
