import express from 'express'
import { generateTTS } from '../services/tts.js'
import { uploadFile, projectKey } from '../services/storage.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const { text, voiceId, projectId, sceneId } = req.body
    if (!text) {
      return res.status(400).json({ error: 'text is required' })
    }

    const { audioBuffer, contentType } = await generateTTS({ text, voiceId })

    // If projectId and sceneId provided, save to storage
    let storageKey = null
    if (projectId && sceneId) {
      const key = projectKey({ projectId, type: 'audio', filename: `${sceneId}.mp3` })
      storageKey = await uploadFile({ buffer: audioBuffer, key, contentType })
    }

    // Return JSON with storage key if saved, otherwise stream audio
    if (storageKey) {
      res.json({ storageKey, contentType })
    } else {
      res.setHeader('Content-Type', contentType)
      res.setHeader('Content-Length', audioBuffer.length)
      res.send(audioBuffer)
    }
  } catch (err) {
    console.error('[voice] error:', err.message)
    res.status(500).json({ error: 'Failed to generate voiceover: ' + err.message })
  }
})

export default router
