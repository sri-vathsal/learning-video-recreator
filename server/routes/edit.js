import express from 'express'
import { enqueueEditJob } from '../services/jobs.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const { projectId, scenes, outputPath } = req.body
    if (!projectId || !scenes) {
      return res.status(400).json({ error: 'projectId and scenes are required' })
    }

    const { jobId } = await enqueueEditJob({ projectId, scenes, outputPath })

    res.json({ jobId, status: 'queued' })
  } catch (err) {
    console.error('[edit] error:', err.message)
    res.status(500).json({ error: 'Failed to queue edit job: ' + err.message })
  }
})

export default router
