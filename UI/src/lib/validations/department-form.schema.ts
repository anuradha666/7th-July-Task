import { z } from 'zod'

import { postalCodeSchema } from '@/lib/validations/postal-code'

export const departmentFormSchema = z.object({
  departmentName: z
    .string()
    .trim()
    .min(3, 'Department name must be at least 3 characters')
    .max(100, 'Department name must be at most 100 characters'),

  departmentCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(
      /^[A-Z0-9-]{2,10}$/,
      'Code must be 2-10 characters: letters, numbers, or hyphens',
    ),

  departmentHead: z
    .string()
    .trim()
    .min(3, 'Department head must be at least 3 characters')
    .max(50, 'Department head must be at most 50 characters'),

  address: z
    .string()
    .trim()
    .min(10, 'Address must be at least 10 characters')
    .max(200, 'Address must be at most 200 characters'),

  state: z.string().min(1, 'Please select a state'),

  country: z.string().min(1, 'Please select a country'),

  pincode: postalCodeSchema,

  createdDate: z
    .date({ error: 'Created date is required' })
    .refine((date) => date <= new Date(), 'Created date cannot be in the future'),

  description: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be at most 500 characters'),

  numberOfEmployees: z
    .number({ error: 'Number of employees is required' })
    .int('Must be a whole number')
    .min(0, 'Cannot be negative')
    .max(100000, 'Enter a realistic number of employees'),

  budget: z
    .number({ error: 'Budget is required' })
    .min(0, 'Cannot be negative')
    .max(1_000_000_000, 'Enter a realistic budget'),

  status: z.string().min(1, 'Please select a status'),
})

export type DepartmentFormValues = z.infer<typeof departmentFormSchema>

export const departmentFormDefaultValues: Partial<DepartmentFormValues> = {
  departmentName: '',
  departmentCode: '',
  departmentHead: '',
  address: '',
  state: '',
  country: '',
  pincode: '',
  description: '',
  status: undefined,
}
