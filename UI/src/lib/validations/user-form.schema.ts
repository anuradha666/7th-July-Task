import { z } from 'zod'

import { postalCodeSchema } from '@/lib/validations/postal-code'

const PASSWORD_MIN_LENGTH = 8

export const addressSchema = z.object({
  address: z
    .string()
    .trim()
    .min(10, 'Address must be at least 10 characters')
    .max(200, 'Address must be at most 200 characters'),

  state: z.string().min(1, 'Please select a state'),

  country: z.string().min(1, 'Please select a country'),

  pincode: postalCodeSchema,
})

export type AddressValues = z.infer<typeof addressSchema>

export const addressDefaultValues: AddressValues = {
  address: '',
  state: '',
  country: '',
  pincode: '',
}

export const userFormSchema = z.object({
  userName: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be at most 20 characters')
    .regex(
      /^[a-zA-Z0-9_]+$/,
      'Username can only contain letters, numbers, and underscores',
    ),

  pwdField: z
    .string()
    .min(PASSWORD_MIN_LENGTH, `Password must be at least ${PASSWORD_MIN_LENGTH} characters`)
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^a-zA-Z0-9]/, 'Password must contain at least one special character'),

  dateOfBirth: z
    .date({ error: 'Date of birth is required' })
    .refine((date) => date <= new Date(), 'Date of birth cannot be in the future'),

  addresses: z
    .array(addressSchema)
    .min(1, 'Add at least one address'),
})

export type UserFormValues = z.infer<typeof userFormSchema>

export const userFormDefaultValues: Partial<UserFormValues> = {
  userName: '',
  pwdField: '',
  addresses: [addressDefaultValues],
}
