import { Router } from 'express'
import { pool } from '../db/pool.ts'
import { asyncHandler } from '../asyncHandler.ts'

export const statesRouter = Router()

statesRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const country = String(req.query.country ?? '')

    if (!country) {
      res.status(400).json({ error: 'Query param "country" (name or ISO2 code) is required' })
      return
    }

    const { rows } = await pool.query(
      `SELECT s.name, s.state_code
       FROM states s
       JOIN countries c ON c.id = s.country_id
       WHERE c.iso2 = UPPER($1) OR LOWER(c.name) = LOWER($1)
       ORDER BY s.name ASC`,
      [country],
    )
    res.json(rows)
  }),
)
