import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import { requireAuth } from '@clerk/express'
import prismaPackage from '@prisma/client'

const { PrismaClient } = prismaPackage
const prisma = new PrismaClient()
const app = express()

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map(origin => origin.trim())

app.disable('x-powered-by')
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
        const error = new Error('Origin not allowed')
        error.code = 'ORIGIN_NOT_ALLOWED'
        return callback(error)
    },
    credentials: true,
}))
app.use(express.json({ limit: '32kb' }))

const clerkConfigured = Boolean(
    process.env.CLERK_SECRET_KEY &&
    process.env.CLERK_PUBLISHABLE_KEY &&
    !process.env.CLERK_SECRET_KEY.includes('replace-with') &&
    !process.env.CLERK_PUBLISHABLE_KEY.includes('replace-with')
)

const apiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please try again shortly.' },
})
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many attempts. Please try again later.' },
})

app.use('/api', apiLimiter)

app.get('/api/health', async (_req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`
        res.json({ status: 'ok', service: 'SkillTrail API', database: 'connected' })
    } catch (_error) {
        res.status(503).json({ status: 'error', service: 'SkillTrail API', database: 'disconnected' })
    }
})

const profileSchema = z.object({
    name: z.string().trim().min(2).max(80),
    timezone: z.string().trim().min(2).max(80).optional(),
}).strict()

app.post('/api/auth/check', authLimiter, async (req, res) => {
    if (!clerkConfigured) return res.status(503).json({ error: 'Authentication is temporarily unavailable.' })
    return requireAuth()(req, res, () => res.json({ authenticated: true, userId: req.auth().userId }))
})

app.patch('/api/profile', authLimiter, async (req, res) => {
    if (!clerkConfigured) return res.status(503).json({ error: 'Authentication is temporarily unavailable.' })

    return requireAuth()(req, res, () => {
        const parsed = profileSchema.safeParse(req.body)
        if (!parsed.success) {
            return res.status(400).json({ error: 'Please check the submitted information.' })
        }

        return res.json({ saved: true, profile: parsed.data })
    })
})

app.use('/api', (_req, res) => {
    res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Feature implementation is pending.' } })
})

app.use((error, _req, res, _next) => {
    if (error?.code === 'ORIGIN_NOT_ALLOWED') {
        return res.status(403).json({ error: 'Request not allowed.' })
    }
    return res.status(500).json({ error: 'An unexpected error occurred.' })
})

const port = process.env.PORT || 3001
app.listen(port, () => console.log(`SkillTrail API listening on port ${port}`))
