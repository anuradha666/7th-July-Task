import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { pool } from '../db/pool.ts'
import { asyncHandler } from '../asyncHandler.ts'
import { postalCodeSchema } from '../postalCode.ts'
import { pastOrPresentDateSchema } from '../dateOnly.ts'

export const usersRouter = Router()

const addressPayloadSchema = z.object({
  address: z.string().trim().min(10).max(200),
  country: z.string().min(1),
  state: z.string().min(1),
  pincode: postalCodeSchema,
})

const userPayloadSchema = z.object({
  userName: z
    .string()
    .trim()
    .min(3)
    .max(20)
    .regex(/^[a-zA-Z0-9_]+$/),
  pwdField: z.string().min(8),
  dateOfBirth: pastOrPresentDateSchema,
  addresses: z.array(addressPayloadSchema).min(1),
})

usersRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const { rows: users } = await pool.query(
      'SELECT id, user_name, date_of_birth, created_at FROM users ORDER BY created_at DESC',
    )
    const { rows: addresses } = await pool.query('SELECT * FROM user_addresses')

    const usersWithAddresses = users.map((user) => ({
      ...user,
      addresses: addresses.filter((a) => a.user_id === user.id),
    }))

    res.json(usersWithAddresses)
  }),
)

usersRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const parsed = userPayloadSchema.safeParse(req.body)

    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() })
      return
    }

    const u = parsed.data
    const client = await pool.connect()

    try {
      await client.query('BEGIN')

      const passwordHash = await bcrypt.hash(u.pwdField, 10)

      const { rows: userRows } = await client.query(
        `INSERT INTO users (user_name, password_hash, date_of_birth)
         VALUES ($1, $2, $3)
         RETURNING id, user_name, date_of_birth, created_at`,
        [u.userName, passwordHash, u.dateOfBirth],
      )
      const user = userRows[0]

      for (const addr of u.addresses) {
        await client.query(
          `INSERT INTO user_addresses (user_id, address, country, state, pincode)
           VALUES ($1, $2, $3, $4, $5)`,
          [user.id, addr.address, addr.country, addr.state, addr.pincode],
        )
      }

      await client.query('COMMIT')
      res.status(201).json({ ...user, addresses: u.addresses })
    } catch (err: any) {
      await client.query('ROLLBACK')
      if (err.code === '23505') {
        res.status(409).json({ error: 'Username already exists' })
        return
      }
      throw err
    } finally {
      client.release()
    }
  }),
)
