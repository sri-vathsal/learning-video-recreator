import { useState } from 'react'
import { FileText, Play, Loader2, ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'
import { generateStoryboard } from '../../lib/api'
import { useProjectStore } from '../../store/useProjectStore'

export default function StoryboardStep({ onContinueToVisuals }) {
  const { script, setStoryboard, setLoading, setError } = useProjectStore()

  const [isGenerating, setIsGenerating] = useState(false)
  const [storyboard, setStoryboardLocal] = useState(null)

  async function handleGenerateStoryboard() {
    if (!script) {
      setError('No script found — go back to Script step first')
      return
    }

    setIsGenerating(true)
    setLoading(true)
    setError(null)

    try {
      const data = await generateStoryboard({ script })
      setStoryboardLocal(data)
      setStoryboard(data)
    } catch (err) {
      setError(err.message || 'Failed to generate storyboard')
    } finally {
      setIsGenerating(false)
      setLoading(false)
    }
  }

  const scenes = (storyboard?.scenes || script?.scenes || []).map((scene) => ({
    ...scene,
    visualSuggestion: scene.visualSuggestion || 'Stock footage related to the topic',
    visualType: scene.visualType || 'stock-footage',
  }))

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Phase 3 — Storyboard
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
            Build Storyboard
          </h1>
        </div>
        <Button
          variant="secondary"
          onClick={() => onContinueToVisuals?.()}
          disabled={!storyboard && !script}
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          Continue to Visuals
        </Button>
      </div>

      {!storyboard && !script ? (
        <Card className="px-5 py-12 text-center">
          <FileText className="mx-auto h-12 w-12 text-zinc-400 mb-4" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-zinc-900">Generate storyboard</h2>
          <p className="mt-1 max-w-md text-sm text-zinc-500">
            Turn your script into a scene-by-scene storyboard with visual suggestions.
          </p>
          <div className="mt-6">
            <Button onClick={handleGenerateStoryboard} className="w-full sm:w-auto">
              <Play className="h-4 w-4 mr-2" aria-hidden="true" />
              Generate Storyboard
            </Button>
          </div>
        </Card>
      ) : (
        <>
          {isGenerating && (
            <Card className="px-5 py-12 text-center">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-zinc-900 mb-4" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-zinc-900">Generating storyboard…</h2>
              <p className="mt-1 text-sm text-zinc-500">
                Creating scene-by-scene visual plan from your script with local AI (Ollama).
              </p>
              <p className="mt-2 text-xs text-zinc-400">
                This takes ~60–90 seconds on CPU. Please wait…
              </p>
              <div className="mt-4 w-full max-w-xs mx-auto">
                <div className="w-full bg-zinc-200 rounded-full h-2">
                  <div className="bg-zinc-900 h-2 rounded-full animate-pulse" style={{ width: '100%' }} />
                </div>
              </div>
            </Card>
          )}

          {storyboard && (
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                Storyboard Scenes
              </p>
              <div className="grid gap-4 lg:grid-cols-3">
                {scenes.map((scene, index) => (
                  <Card key={scene.id || index} className="p-4">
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
                    <p className="mt-1 text-sm text-zinc-600 mb-4">{scene.narration}</p>
                    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 mb-3">
                      <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase mb-1">
                        Visual Suggestion
                      </p>
                      <p className="text-sm text-zinc-700">{scene.visualSuggestion}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-zinc-500">{scene.visualType}</span>
                    </div>
                  </Card>
                ))}
              </div>
              <div className="mt-6">
                <Button onClick={() => onContinueToVisuals?.()}>
                  <ArrowRight className="h-4 w-4 mr-2" aria-hidden="true" />
                  Continue to Visuals
                </Button>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
