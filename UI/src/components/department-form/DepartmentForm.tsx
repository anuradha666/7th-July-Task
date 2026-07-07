import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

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
import { TextareaField } from '@/components/shared/form-fields/TextareaField'
import { SelectField } from '@/components/shared/form-fields/SelectField'
import type { SelectFieldOption } from '@/components/shared/form-fields/SelectField'
import { DateField } from '@/components/shared/form-fields/DateField'
import { NumberField } from '@/components/shared/form-fields/NumberField'
import { AddressDetailsFields } from '@/components/shared/form-fields/AddressDetailsFields'
import { createDepartment, fetchDepartmentStatuses } from '@/lib/api'
import {
  departmentFormDefaultValues,
  departmentFormSchema,
  type DepartmentFormValues,
} from '@/lib/validations/department-form.schema'

export function DepartmentForm() {
  const [submitted, setSubmitted] = useState<DepartmentFormValues | null>(
    null,
  )
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusOptions, setStatusOptions] = useState<SelectFieldOption[]>([])

  const form = useForm<DepartmentFormValues>({
    resolver: zodResolver(departmentFormSchema),
    defaultValues: departmentFormDefaultValues,
    mode: 'onBlur',
  })

  useEffect(() => {
    fetchDepartmentStatuses()
      .then((statuses) =>
        setStatusOptions(statuses.map((status) => ({ value: status, label: status }))),
      )
      .catch(() => setStatusOptions([]))
  }, [])

  async function onSubmit(values: DepartmentFormValues) {
    setSubmitError(null)
    setIsSubmitting(true)
    try {
      await createDepartment(values)
      setSubmitted(values)
      form.reset(departmentFormDefaultValues)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to register department')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="w-full max-w-lg text-left">
      <CardHeader>
        <CardTitle className="text-xl">Department Registration</CardTitle>
        <CardDescription>
          Fill in the details below to register a new department.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-5">
            <TextField
              control={form.control}
              name="departmentName"
              label="Department Name"
              placeholder="e.g. Human Resources"
            />

            <TextField
              control={form.control}
              name="departmentCode"
              label="Department Code"
              placeholder="e.g. HR-01"
            />

            <TextField
              control={form.control}
              name="departmentHead"
              label="Department Head"
              placeholder="e.g. Jane Doe"
            />

            <TextareaField
              control={form.control}
              name="address"
              label="Department Address"
              placeholder="Building, street, locality"
            />

            <AddressDetailsFields
              control={form.control}
              countryName="country"
              stateName="state"
              pincodeName="pincode"
            />

            <DateField
              control={form.control}
              name="createdDate"
              label="Created Date"
              placeholder="Select the creation date"
            />

            <TextareaField
              control={form.control}
              name="description"
              label="Description"
              placeholder="What does this department do?"
            />

            <div className="grid grid-cols-2 gap-4">
              <NumberField
                control={form.control}
                name="numberOfEmployees"
                label="Number of Employees"
                placeholder="e.g. 25"
                min={0}
                step={1}
              />

              <NumberField
                control={form.control}
                name="budget"
                label="Budget"
                placeholder="e.g. 500000"
                min={0}
                step={0.01}
                prefix="₹"
              />
            </div>

            <SelectField
              control={form.control}
              name="status"
              label="Status"
              placeholder="Select status"
              options={statusOptions}
            />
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
                Department{' '}
                <span className="font-medium text-foreground">
                  {submitted.departmentName}
                </span>{' '}
                registered successfully.
              </p>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  )
}
