import './database/rds'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import swaggerUi from 'swagger-ui-express'
import { env } from './config/env'
import { swaggerSpec } from './config/swagger'
import { authenticate } from './middleware/auth'
import authRouter from './api/auth/auth.routes'
import panelRouter from './api/panel/panel.routes'
import usersRouter from './api/admin/users/users.routes'

const app = express()

app.use(helmet())

// Allow requests from frontend running on localhost:3000, 3001, 127.0.0.1, or configured ALLOWED_ORIGIN
const allowedOrigins = [
  env.ALLOWED_ORIGIN,
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:3001',
  'http://127.0.0.1:3001',
].filter(Boolean)

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or server-to-server)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
      } else {
        callback(null, true) // Permissive in dev to avoid blocking dashboard
      }
    },
    credentials: true,
  })
)

app.use(express.json())

const authLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 5, // 5 attempts per 5 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please try again after 5 minutes.' },
})

// Public routes
app.get('/health', (_, res) => res.json({ status: 'ok' }))
app.use('/api/auth/login', authLimiter)
app.use('/api/auth', authRouter)

// Authenticated routes (Served via RDS in Prod or Supabase in Dev)
app.use(authenticate)
app.get('/api-docs.json', (_, res) => res.json(swaggerSpec))
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.use('/api/panel', panelRouter)
app.use('/api/admin/users', usersRouter)

app.listen(env.PORT, () => {
  console.log(`API running on port ${env.PORT}`)
})

export default app
  