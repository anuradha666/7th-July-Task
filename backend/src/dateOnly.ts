import { z } from 'zod'

function todayDateString(): string {
  return new Date().toISOString().slice(0, 10)
}

export const pastOrPresentDateSchema = z
  .iso.date()
  .refine((value) => value <= todayDateString(), 'Date cannot be in the future')
