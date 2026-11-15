import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import path from 'path'

import { initStorage, bucketName, getFilePath } from './services/storage.js'
import { initOpenAI } from './services/llm.js'
import { initTTS } from './services/tts.js'
import { initFFmpeg, assembleVideo } from './services/ffmpegWorker.js'
import { initJobs } from './services/jobs.js'

import transcriptRoute from './routes/transcript.js'
import scriptRoute from './routes/script.js'
import storyboardRoute from './routes/storyboard.js'
import voiceRoute from './routes/voice.js'
import editRoute from './routes/edit.js'
import exportRoute from './routes/export.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(helmet())
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
  })
)
app.use(express.json({ limit: '10mb' }))

// Rate limiting
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60, // limit each IP to 60 requests per windowMs
})
app.use(limiter)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'learning-video-recreator-server' })
})

app.get('/api/test', (req, res) => {
  res.json({ ok: true, message: 'test route works' })
})

// API routes
app.use('/api/transcript', transcriptRoute)
app.use('/api/script', scriptRoute)
app.use('/api/storyboard', storyboardRoute)
app.use('/api/voice', voiceRoute)
app.use('/api/edit', editRoute)
app.use('/api/export', exportRoute)
console.log('[routes] API routes mounted: /api/transcript, /api/script, /api/storyboard, /api/voice, /api/edit, /api/export')

// Serve local storage files
app.use('/storage', express.static(bucketName))
console.log(`[routes] Static files served at /storage -> ${bucketName}`)

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: err.message || 'Internal server error' })
})

// Initialize services
initStorage()
initOpenAI()
initTTS()
initFFmpeg()

// Job processor for video assembly
async function processEditJob(job) {
  const { projectId, scenes, outputPath } = job.data
  console.log('[jobs] Processing edit job:', job.id, { projectId, sceneCount: scenes?.length })

  // Resolve local file paths for visual and audio assets
  const resolvedScenes = []
  for (const scene of scenes) {
    const visualPath = await getFilePath({ key: scene.visualPath }).catch(() => scene.visualPath)
    const audioPath = await getFilePath({ key: scene.audioPath }).catch(() => scene.audioPath)
    resolvedScenes.push({
      ...scene,
      visualPath,
      audioPath,
    })
  }

  // Ensure output goes to storage directory
  const storageOutputPath = path.join(bucketName, outputPath)
  await assembleVideo({ scenes: resolvedScenes, outputPath: storageOutputPath })
  console.log('[jobs] Edit job completed:', job.id)
  return { outputPath }
}

initJobs(process.env.REDIS_URL, processEditJob)

app.listen(PORT, () => {
  console.log(`[server] Learning Video Recreator backend running on http://localhost:${PORT}`)
})

export default app
