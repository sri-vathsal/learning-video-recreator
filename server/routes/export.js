import express from 'express'
import { videoQueue } from '../services/jobs.js'
import { getFileUrl } from '../services/storage.js'

const router = express.Router()

router.get('/export/:jobId', async (req, res) => {
  const { jobId } = req.params

  if (!videoQueue) {
    return res.status(503).json({ error: 'Job queue not initialized' })
  }

  try {
    const job = await videoQueue.getJob(jobId)
    if (!job) {
      return res.status(404).json({ error: 'Job not found' })
    }

    const state = await job.getState()
    const progress = job.progress

    let downloadUrl = null
    if (state === 'completed') {
      const result = job.returnvalue
      if (result?.outputPath) {
        downloadUrl = await getFileUrl({ key: result.outputPath })
      }
    }

    res.json({
      jobId,
      status: state,
      progress,
      downloadUrl,
    })
  } catch (err) {
    console.error('[export] error:', err.message)
    res.status(500).json({ error: 'Failed to get job status: ' + err.message })
  }
})

export default router
