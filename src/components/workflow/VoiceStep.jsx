import { useState } from 'react'
import { Mic, Play, Loader2, ArrowRight, Volume2 } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'
import { generateTTS } from '../../lib/api'
import { useProjectStore } from '../../store/useProjectStore'

export default function VoiceStep({ onContinueToEdit }) {
  const { storyboard, voiceovers, setVoiceover, setLoading, setError, projectName } =
    useProjectStore()

  const scenes = (storyboard?.scenes || []).map((scene) => ({
    ...scene,
    narration: scene.narration || '',
  }))

  const [isGenerating, setIsGenerating] = useState(false)
  const [audioUrls, setAudioUrls] = useState({})

  async function handleGenerateVoice(sceneId, narration) {
    if (!narration) return
    setIsGenerating(true)
    setLoading(true)
    try {
      const result = await generateTTS({
        text: narration,
        projectId: projectName || 'default-project',
        sceneId: String(sceneId)
      })
      let url
      if (result.storageKey) {
        // Audio saved to storage, fetch via /storage/ endpoint
        url = `/storage/${result.storageKey}`
      } else {
        // Legacy: audio buffer returned directly
        url = URL.createObjectURL(new Blob([result], { type: 'audio/mpeg' }))
      }
      setAudioUrls((prev) => ({ ...prev, [sceneId]: url }))
      setVoiceover(sceneId, url)
    } catch (err) {
      setError(err.message || 'Failed to generate voiceover')
    } finally {
      setIsGenerating(false)
      setLoading(false)
    }
  }

  async function handleGenerateAll() {
    for (const scene of scenes) {
      await handleGenerateVoice(scene.id || scenes.indexOf(scene), scene.narration)
    }
  }

  if (!storyboard || scenes.length === 0) {
    return (
      <Card className="px-5 py-12 text-center">
        <Mic className="mx-auto h-12 w-12 text-zinc-400 mb-4" aria-hidden="true" />
        <h2 className="text-sm font-semibold text-zinc-900">Generate Voiceovers</h2>
        <p className="mt-1 max-w-md text-sm text-zinc-500">
          Generate TTS audio for each scene's narration.
        </p>
        <p className="mt-3 text-sm text-zinc-400">
          Generate the storyboard first to create voiceovers per scene.
        </p>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Phase 5 — Voice
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">Voiceovers</h1>
        </div>
        <Button
          variant="secondary"
          onClick={() => onContinueToEdit?.()}
          disabled={!storyboard}
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          Continue to Edit
        </Button>
      </div>

      <p className="text-sm text-zinc-600">
        Generate text-to-speech audio for each scene. Audio plays in-browser and is stored
        per scene for the final video assembly.
      </p>

      <div className="grid gap-4 lg:grid-cols-3">
        {scenes.map((scene, index) => {
          const sceneId = scene.id || index
          const hasAudio = !!audioUrls[sceneId] || !!voiceovers[sceneId]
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
              <p className="mt-1 text-sm text-zinc-600 mb-4 line-clamp-2">
                {scene.narration}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={isGenerating}
                  onClick={() =>
                    handleGenerateVoice(sceneId, scene.narration)
                  }
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${
                    hasAudio
                      ? 'border-zinc-900 bg-zinc-900 text-white'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                  }`}
                >
                  {isGenerating ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{hasAudio ? 'Generated' : 'Generate'}</span>
                </button>
              </div>
              {hasAudio && (
                <audio
                  key={sceneId}
                  src={audioUrls[sceneId] || voiceovers[sceneId]}
                  controls
                  className="mt-3 w-full"
                  aria-label={`Scene ${index + 1} voiceover`}
                />
              )}
            </Card>
          )
        })}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <Button
          onClick={handleGenerateAll}
          disabled={isGenerating}
          className="flex-1"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" aria-hidden="true" />
              Generating all…
            </>
          ) : (
            <>
              <Play className="h-4 w-4 mr-2" aria-hidden="true" />
              Generate All Voiceovers
            </>
          )}
        </Button>
        <Button variant="secondary" onClick={() => onContinueToEdit?.()}>
          <ArrowRight className="h-4 w-4 mr-2" aria-hidden="true" />
          Continue to Edit
        </Button>
      </div>
    </div>
  )
}
