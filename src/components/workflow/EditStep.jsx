import { useState, useEffect } from 'react'
import { Play, Loader2, ArrowRight, Film, AlertTriangle } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'
import { queueEditJob, checkExportStatus } from '../../lib/api'
import { useProjectStore } from '../../store/useProjectStore'

// Extract storage key from /storage/... URL
function extractStorageKey(url) {
  if (!url) return null
  const prefix = '/storage/'
  const idx = url.indexOf(prefix)
  if (idx === -1) return null
  return url.slice(idx + prefix.length)
}

export default function EditStep({ onContinueToExport }) {
  const { storyboard, voiceovers, projectName, setEditState, setLoading, setError } =
    useProjectStore()

  const [isQueuing, setIsQueuing] = useState(false)
  const [jobId, setJobId] = useState(null)
  const [status, setStatus] = useState(null)

  const scenes = (storyboard?.scenes || []).map((scene) => ({
    ...scene,
    narration: scene.narration || '',
    durationSec: scene.durationSec || 5,
  }))

  useEffect(() => {
    if (!jobId) return
    const interval = setInterval(async () => {
      try {
        const data = await checkExportStatus(jobId)
        setStatus(data.status)
        if (data.status === 'completed' || data.status === 'failed') {
          clearInterval(interval)
          setEditState({ jobId, status: data.status, downloadUrl: data.downloadUrl })
        }
      } catch (err) {
        console.error('[edit] poll error:', err.message)
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [jobId, setEditState])

  async function handleQueueEdit() {
    if (!scenes.length) {
      setError('No scenes to edit')
      return
    }

    // Check which scenes have audio
    const scenesWithAudio = scenes.filter((scene, i) => {
      const sceneId = scene.id || i
      const audioUrl = voiceovers[sceneId]
      return audioUrl && extractStorageKey(audioUrl)
    })

    if (scenesWithAudio.length === 0) {
      setError('No scenes have voiceover audio generated. Please generate voiceovers first.')
      return
    }

    if (scenesWithAudio.length < scenes.length) {
      console.warn('[edit] Some scenes missing audio, proceeding with available scenes')
    }

    setIsQueuing(true)
    setLoading(true)
    setError(null)

    try {
      const sceneInputs = scenes.map((scene, i) => {
        const sceneId = scene.id || i
        const audioUrl = voiceovers[sceneId]
        const audioKey = extractStorageKey(audioUrl)
        return {
          id: sceneId,
          visualPath: `placeholder-visual-${i}.mp4`, // TODO: replace with actual visual assets
          audioPath: audioKey,
          narration: scene.narration,
          durationSec: scene.durationSec,
        }
      })

      const data = await queueEditJob({
        projectId: projectName || 'default-project',
        scenes: sceneInputs,
        outputPath: `exports/${(projectName || 'project').replace(/\s+/g, '_')}_final.mp4`,
      })

      setJobId(data.jobId)
      setStatus(data.status)
      setEditState({ jobId: data.jobId, status: data.status })
    } catch (err) {
      setError(err.message || 'Failed to queue edit job')
    } finally {
      setIsQueuing(false)
      setLoading(false)
    }
  }

  if (!storyboard || scenes.length === 0) {
    return (
      <Card className="px-5 py-12 text-center">
        <Film className="mx-auto h-12 w-12 text-zinc-400 mb-4" aria-hidden="true" />
        <h2 className="text-sm font-semibold text-zinc-900">Assemble Video</h2>
        <p className="mt-1 max-w-md text-sm text-zinc-500">
          Queue the final video assembly using ffmpeg.
        </p>
        <p className="mt-3 text-sm text-zinc-400">
          Complete the storyboard and voice steps first.
        </p>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Phase 6 — Edit
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">Edit & Assemble</h1>
        </div>
        <Button
          variant="secondary"
          onClick={() => onContinueToExport?.()}
          disabled={!jobId || status !== 'completed'}
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          Continue to Export
        </Button>
      </div>

      <p className="text-sm text-zinc-600">
        Assemble the final video from visual assets and voiceover audio using ffmpeg.
        The job runs server-side and you can poll its status here.
      </p>

      <div className="grid gap-4 lg:grid-cols-3">
        {scenes.map((scene, index) => {
          const sceneId = scene.id || index
          const hasAudio = !!voiceovers[sceneId]
          return (
            <Card key={sceneId} className="p-4">
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs font-medium text-zinc-500 uppercase">
                  Scene {index + 1}
                </span>
                <span className="text-xs font-medium text-zinc-400">
                  {scene.durationSec}s
                </span>
              </div>
              <h3 className="text-sm font-semibold text-zinc-900 mb-2">
                {scene.title}
              </h3>
              <div className="flex items-center gap-2 text-xs mb-3">
                <span className={`rounded-full px-2 py-0.5 ${
                  hasAudio ? 'bg-green-100 text-green-700' : 'bg-zinc-100 text-zinc-500'
                }`}>
                  {hasAudio ? 'Audio ready' : 'No audio'}
                </span>
              </div>
              <p className="text-sm text-zinc-600">
                {scene.visualSuggestion || 'Visual asset needed'}
              </p>
            </Card>
          )
        })}
      </div>

      <div className="mt-6">
        <Button
          onClick={handleQueueEdit}
          disabled={isQueuing}
          className="w-full sm:w-auto"
        >
          {isQueuing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" aria-hidden="true" />
              Queuing…
            </>
          ) : (
            <>
              <Play className="h-4 w-4 mr-2" aria-hidden="true" />
              Queue Edit Job
            </>
          )}
        </Button>
      </div>

      {jobId && (
        <Card className="p-4 rounded-lg border border-zinc-200 bg-zinc-50">
          <h3 className="text-sm font-semibold text-zinc-900 mb-2">Job Status</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500">Job ID</span>
              <span className="font-mono text-xs text-zinc-400">{jobId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500">Status</span>
              <span className={`font-medium ${status === 'completed' ? 'text-green-700' : status === 'failed' ? 'text-red-700' : 'text-zinc-700'}`}>
                {status || 'queued'}
              </span>
            </div>
            <div className="w-full bg-zinc-200 rounded-full h-2">
              <div
                className={`bg-zinc-900 h-2 rounded-full transition-all duration-300`}
                style={{ width: status === 'completed' ? '100%' : status === 'failed' ? '0%' : '30%' }}
              />
            </div>
          </div>
        </Card>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}
    </div>
  )
}
