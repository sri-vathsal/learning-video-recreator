import express from 'express'
import { generateScript } from '../services/llm.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const { transcript, videoTitle, projectName } = req.body
    if (!transcript) {
      return res.status(400).json({ error: 'transcript is required' })
    }

    const script = await generateScript({ transcript, videoTitle, projectName })

    res.json(script)
  } catch (err) {
    console.error('[script] error:', err.message)
    res.status(500).json({ error: 'Failed to generate script: ' + err.message })
  }
})

export default router
