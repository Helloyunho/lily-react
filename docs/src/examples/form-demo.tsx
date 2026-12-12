import { useForm } from 'react-hook-form'
import { toast } from '@/registry/ui/sonner'
import { Form, FormButton, FormControl, FormDescription, FormField, FormFieldErrors, FormItem, FormLabel } from '@/registry/ui/form'
import { Input } from '@/registry/ui/input'

export default function FormDemo () {
  const form = useForm({ defaultValues: { username: '' } })

  return (
    <Form {...form}>
      <form
        className='flex w-full max-w-sm flex-col gap-5'
        onSubmit={form.handleSubmit(
          (values) => toast.success(`Saved as ${values.username}`),
          () => toast.error('Please fix the errors in the form.')
        )}
      >
        <FormField
          control={form.control}
          name='username'
          rules={{
            minLength: { value: 2, message: 'Use at least 2 characters.' },
            maxLength: { value: 50, message: 'Use at most 50 characters.' }
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl><Input placeholder='lily' {...field} /></FormControl>
              <FormDescription>This is your public display name.</FormDescription>
              <FormFieldErrors />
            </FormItem>
          )}
        />
        <FormButton className='w-fit'>Save</FormButton>
      </form>
    </Form>
  )
}
