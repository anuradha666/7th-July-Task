import { Router } from 'express'
import { pool } from '../db/pool.ts'
import { asyncHandler } from '../asyncHandler.ts'

export const countriesRouter = Router()

countriesRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const { rows } = await pool.query(
      'SELECT iso2, name FROM countries ORDER BY name ASC',
    )
    res.json(rows)
  }),
)
