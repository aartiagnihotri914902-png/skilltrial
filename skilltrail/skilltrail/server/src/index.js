import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import prismaPackage from '@prisma/client'

const { PrismaClient } = prismaPackage
const prisma = new PrismaClient()
const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/health', async (_req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`
        res.json({ status: 'ok', service: 'SkillTrail API', database: 'connected' })
    } catch (_error) {
        res.status(503).json({ status: 'error', service: 'SkillTrail API', database: 'disconnected' })
    }
})

app.post('/api/auth/register', async (req, res) => {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email and password are required.' })
    }

    try {
        const passwordHash = await bcrypt.hash(password, 12)
        const user = await prisma.user.create({
            data: { name, email: email.toLowerCase(), passwordHash },
            select: { id: true, name: true, email: true, timezone: true },
        })
        return res.status(201).json({ user })
    } catch (error) {
        if (error?.code === 'P2002') {
            return res.status(409).json({ error: 'An account with this email already exists.' })
        }
        return res.status(500).json({ error: 'Unable to create account.' })
    }
})

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' })
    }

    const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } })
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).json({ error: 'Invalid email or password.' })
    }

    return res.json({
        user: { id: user.id, name: user.name, email: user.email, timezone: user.timezone },
    })
})

app.use('/api', (_req, res) => {
    res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Feature implementation is pending.' } })
})

const port = process.env.PORT || 3001
app.listen(port, () => console.log(`SkillTrail API listening on port ${port}`))
