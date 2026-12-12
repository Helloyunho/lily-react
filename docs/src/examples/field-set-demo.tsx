import { Checkbox } from '@/registry/ui/checkbox'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet, FieldSeparator } from '@/registry/ui/field'
import { Input } from '@/registry/ui/input'

export default function FieldSetDemo () {
  return (
    <FieldGroup className='w-full max-w-sm'>
      <FieldSet>
        <FieldLegend>Shipping address</FieldLegend>
        <Field>
          <FieldLabel htmlFor='fs-street'>Street</FieldLabel>
          <Input id='fs-street' placeholder='1 Lily Lane' />
        </Field>
        <Field>
          <FieldLabel htmlFor='fs-city'>City</FieldLabel>
          <Input id='fs-city' placeholder='Seoul' />
        </Field>
      </FieldSet>
      <FieldSeparator>Or</FieldSeparator>
      <Field className='flex-row items-center gap-3'>
        <Checkbox id='fs-same' />
        <div className='flex flex-col gap-1'>
          <FieldLabel htmlFor='fs-same'>Same as billing address</FieldLabel>
          <FieldDescription>We&apos;ll copy it over when you save.</FieldDescription>
        </div>
      </Field>
    </FieldGroup>
  )
}
