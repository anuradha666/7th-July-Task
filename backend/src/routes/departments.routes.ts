import { Router } from 'express'
import { z } from 'zod'
import { pool } from '../db/pool.ts'
import { asyncHandler } from '../asyncHandler.ts'
import { postalCodeSchema } from '../postalCode.ts'
import { pastOrPresentDateSchema } from '../dateOnly.ts'

export const departmentsRouter = Router()

const departmentPayloadSchema = z.object({
  departmentName: z.string().trim().min(3).max(100),
  departmentCode: z.string().trim().toUpperCase().regex(/^[A-Z0-9-]{2,10}$/),
  departmentHead: z.string().trim().min(3).max(50),
  address: z.string().trim().min(10).max(200),
  country: z.string().min(1),
  state: z.string().min(1),
  pincode: postalCodeSchema,
  createdDate: pastOrPresentDateSchema,
  description: z.string().trim().min(10).max(500),
  numberOfEmployees: z.number().int().min(0).max(100000),
  budget: z.number().min(0).max(1_000_000_000),
  status: z.string().min(1),
})

departmentsRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const { rows } = await pool.query(
      'SELECT * FROM departments ORDER BY created_at DESC',
    )
    res.json(rows)
  }),
)

departmentsRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const parsed = departmentPayloadSchema.safeParse(req.body)

    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() })
      return
    }

    const d = parsed.data

    try {
      const { rows } = await pool.query(
        `INSERT INTO departments
          (department_name, department_code, department_head, address, country, state, pincode,
           created_date, description, number_of_employees, budget, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
         RETURNING *`,
        [
          d.departmentName,
          d.departmentCode,
          d.departmentHead,
          d.address,
          d.country,
          d.state,
          d.pincode,
          d.createdDate,
          d.description,
          d.numberOfEmployees,
          d.budget,
          d.status,
        ],
      )
      res.status(201).json(rows[0])
    } catch (err: any) {
      if (err.code === '23505') {
        res.status(409).json({ error: 'Department code already exists' })
        return
      }
      if (err.code === '23503') {
        res.status(400).json({ error: 'Invalid status value' })
        return
      }
      throw err
    }
  }),
)
