import express from 'express'
import { generateStoryboard } from '../services/llm.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const { script } = req.body
    if (!script) {
      return res.status(400).json({ error: 'script is required' })
    }

    const storyboard = await generateStoryboard({ script })

    res.json(storyboard)
  } catch (err) {
    console.error('[storyboard] error:', err.message)
    res.status(500).json({ error: 'Failed to generate storyboard: ' + err.message })
  }
})

export default router
