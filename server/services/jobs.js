import { Queue, Worker } from 'bullmq'

let videoQueue = null
let videoWorker = null

export function initJobs(redisUrl, onProcessJob) {
  if (!redisUrl || redisUrl === 'redis://localhost:6379') {
    console.warn('[jobs] REDIS_URL not configured - job queue disabled')
    return
  }

  videoQueue = new Queue('video-editing', { connection: { url: redisUrl } })

  if (onProcessJob) {
    videoWorker = new Worker(
      'video-editing',
      onProcessJob,
      { connection: { url: redisUrl } }
    )
    videoWorker.on('completed', (job) => console.log('[jobs] completed', job.id))
    videoWorker.on('failed', (job, err) => console.error('[jobs] failed', job.id, err.message))
  }

  console.log('[jobs] BullMQ initialized')
}

export function isJobsReady() {
  return !!videoQueue
}

/**
 * Enqueue a video edit/export job.
 */
export async function enqueueEditJob({ projectId, scenes, outputPath }) {
  if (!videoQueue) throw new Error('Job queue not initialized')

  const job = await videoQueue.add(
    'assemble-video',
    { projectId, scenes, outputPath },
    { attempts: 2, backoff: { type: 'exponential', delay: 2000 } }
  )

  return { jobId: job.id }
}

export { videoQueue }
