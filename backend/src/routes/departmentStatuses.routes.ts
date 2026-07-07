import { Router } from 'express'
import { pool } from '../db/pool.ts'
import { asyncHandler } from '../asyncHandler.ts'

export const departmentStatusesRouter = Router()

departmentStatusesRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const { rows } = await pool.query(
      'SELECT name FROM department_statuses ORDER BY id ASC',
    )
    res.json(rows.map((row) => row.name))
  }),
)
