import express from 'express'

const router = express.Router()

router.get('/export/:jobId', (req, res) => {
  const { jobId } = req.params
  res.json({
    jobId,
    status: 'not-implemented',
    message: 'Export status endpoint - connect to BullMQ job status',
    downloadUrl: null,
  })
})

export default router
