import express from 'express'
import { generateTTS } from '../services/tts.js'
import { uploadFile, projectKey } from '../services/storage.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const { text, voiceId } = req.body
    if (!text) {
      return res.status(400).json({ error: 'text is required' })
    }

    const { audioBuffer, contentType } = await generateTTS({ text, voiceId })

    res.setHeader('Content-Type', contentType)
    res.setHeader('Content-Length', audioBuffer.length)
    res.send(audioBuffer)
  } catch (err) {
    console.error('[voice] error:', err.message)
    res.status(500).json({ error: 'Failed to generate voiceover: ' + err.message })
  }
})

export default router
