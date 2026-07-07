import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useFieldArray, useForm } from 'react-hook-form'
import { PlusCircle } from 'lucide-react'

import { Form } from '@/components/shared/ui/form'
import { Button } from '@/components/shared/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/shared/ui/card'
import { TextField } from '@/components/shared/form-fields/TextField'
import { PasswordField } from '@/components/shared/form-fields/PasswordField'
import { DateField } from '@/components/shared/form-fields/DateField'
import { AddressFields } from '@/components/user-form/AddressFields'
import { createUser } from '@/lib/api'
import {
  addressDefaultValues,
  userFormDefaultValues,
  userFormSchema,
  type UserFormValues,
} from '@/lib/validations/user-form.schema'

export function UserForm() {
  const [submitted, setSubmitted] = useState<UserFormValues | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: userFormDefaultValues,
    mode: 'onBlur',
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'addresses',
  })

  async function onSubmit(values: UserFormValues) {
    setSubmitError(null)
    setIsSubmitting(true)
    try {
      await createUser(values)
      setSubmitted(values)
      form.reset(userFormDefaultValues)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to register user')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="w-full max-w-lg text-left">
      <CardHeader>
        <CardTitle className="text-xl">Create your account</CardTitle>
        <CardDescription>
          Fill in the details below to register.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-5">
            <TextField
              control={form.control}
              name="userName"
              label="Username"
              placeholder="jane_doe"
              autoComplete="username"
            />

            <PasswordField
              control={form.control}
              name="pwdField"
              label="Password"
              placeholder="Enter a strong password"
            />

            <DateField
              control={form.control}
              name="dateOfBirth"
              label="Date of birth"
              placeholder="Select your date of birth"
            />

            <div className="grid gap-3">
              {fields.map((field, index) => (
                <AddressFields
                  key={field.id}
                  control={form.control}
                  index={index}
                  canRemove={fields.length > 1}
                  onRemove={() => remove(index)}
                />
              ))}

              {form.formState.errors.addresses?.root && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.addresses.root.message}
                </p>
              )}

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="justify-self-start"
                onClick={() => append(addressDefaultValues)}
              >
                <PlusCircle className="size-4" />
                Add another address
              </Button>
            </div>
          </CardContent>

          <CardFooter className="mt-6 flex-col gap-3">
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>
            {submitError && (
              <p className="text-sm text-destructive">{submitError}</p>
            )}
            {submitted && (
              <p className="text-sm text-muted-foreground">
                Form submitted successfully for{' '}
                <span className="font-medium text-foreground">
                  {submitted.userName}
                </span>{' '}
                with {submitted.addresses.length} address
                {submitted.addresses.length > 1 ? 'es' : ''}.
              </p>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  )
}
