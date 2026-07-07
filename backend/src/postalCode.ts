import { z } from 'zod'

export const postalCodeSchema = z
  .string()
  .trim()
  .min(3, 'Postal code must be at least 3 characters')
  .max(10, 'Postal code must be at most 10 characters')
  .regex(
    /^[A-Za-z0-9][A-Za-z0-9\s-]*[A-Za-z0-9]$/,
    'Enter a valid postal code',
  )
