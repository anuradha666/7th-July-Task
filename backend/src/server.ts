import 'dotenv/config'
import express from 'express'
import cors from 'cors'

import { countriesRouter } from './routes/countries.routes.ts'
import { statesRouter } from './routes/states.routes.ts'
import { departmentStatusesRouter } from './routes/departmentStatuses.routes.ts'
import { departmentsRouter } from './routes/departments.routes.ts'
import { usersRouter } from './routes/users.routes.ts'

const app = express()
const port = process.env.PORT ?? 4000
const allowedOrigins = (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(',')

app.use(cors({ origin: allowedOrigins }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/countries', countriesRouter)
app.use('/api/states', statesRouter)
app.use('/api/department-statuses', departmentStatusesRouter)
app.use('/api/departments', departmentsRouter)
app.use('/api/users', usersRouter)

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`)
})
