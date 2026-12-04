import express from 'express'

const app = express()
app.use(express.json())

app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'SkillTrail API', mode: 'scaffold' })
})

app.use('/api', (_req, res) => {
    res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Feature implementation is pending approved integration phase.' } })
})

const port = process.env.PORT || 3001
app.listen(port, () => console.log(`SkillTrail API scaffold listening on port ${port}`))
