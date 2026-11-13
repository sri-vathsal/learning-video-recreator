import express from 'express'
import { extractVideoId, getTranscriptText } from '../services/youtubeTranscript.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const { url } = req.body
    if (!url) {
      return res.status(400).json({ error: 'url is required' })
    }

    const videoId = extractVideoId(url)
    if (!videoId) {
      return res.status(400).json({ error: 'Could not extract video ID from URL' })
    }

    const { items, text } = await getTranscriptText(videoId)

    res.json({
      videoId,
      transcript: items,
      text,
      wordCount: text.split(/\s+/).length,
    })
  } catch (err) {
    console.error('[transcript] error:', err.message)
    res.status(500).json({ error: 'Failed to fetch transcript: ' + err.message })
  }
})

export default router
