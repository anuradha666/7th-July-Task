import { Pool, types } from 'pg'
import 'dotenv/config'

const DATE_OID = 1082
types.setTypeParser(DATE_OID, (value) => value)

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})
