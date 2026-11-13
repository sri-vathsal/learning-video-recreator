import { useState } from 'react'
import { Image, ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'
import { useProjectStore } from '../../store/useProjectStore'

const VISUAL_TYPES = [
  { id: 'stock-footage', label: 'Stock Footage' },
  { id: 'ai-image', label: 'AI Image' },
  { id: 'screen-recording', label: 'Screen Recording' },
  { id: 'animation', label: 'Animation' },
]

export default function VisualsStep({ onContinueToVoice }) {
  const { storyboard, setVisuals } = useProjectStore()

  const scenes = (storyboard?.scenes || []).map((scene) => ({
    ...scene,
    visualType: scene.visualType || 'stock-footage',
  }))

  const [selectedTypes, setSelectedTypes] = useState(
    new Map(scenes.map((s) => [s.id || scenes.indexOf(s), s.visualType]))
  )

  function handleSelectVisual(sceneId, type) {
    setSelectedTypes((prev) => {
      const next = new Map(prev)
      next.set(sceneId, type)
      return next
    })
  }

  function handleSaveVisuals() {
    const visuals = {
      scenes: scenes.map((scene) => ({
        sceneId: scene.id || scenes.indexOf(scene),
        sceneTitle: scene.title,
        visualType: selectedTypes.get(scene.id || scenes.indexOf(scene)) || 'stock-footage',
        visualSuggestion: scene.visualSuggestion,
      })),
    }
    setVisuals(visuals)
  }

  if (!storyboard || scenes.length === 0) {
    return (
      <Card className="px-5 py-12 text-center">
        <Image className="mx-auto h-12 w-12 text-zinc-400 mb-4" aria-hidden="true" />
        <h2 className="text-sm font-semibold text-zinc-900">Select Visual Assets</h2>
        <p className="mt-1 max-w-md text-sm text-zinc-500">
          Choose a visual style for each storyboard scene.
        </p>
        <p className="mt-3 text-sm text-zinc-400">
          Generate the storyboard first to select visuals per scene.
        </p>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Phase 4 — Visuals
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">Select Visuals</h1>
        </div>
        <Button
          variant="secondary"
          onClick={() => onContinueToVoice?.()}
          disabled={!storyboard}
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          Continue to Voice
        </Button>
      </div>

      <p className="text-sm text-zinc-600">
        Choose the visual style for each scene. Stock footage and AI images are placeholders —
        connect your own asset provider in production.
      </p>

      <div className="grid gap-4 lg:grid-cols-3">
        {scenes.map((scene, index) => {
          const sceneId = scene.id || index
          const currentType = selectedTypes.get(sceneId)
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
              <p className="mt-1 text-sm text-zinc-600 mb-4">
                {scene.visualSuggestion || 'No suggestion available'}
              </p>
              <div className="space-y-2">
                {VISUAL_TYPES.map((vt) => (
                  <button
                    key={vt.id}
                    type="button"
                    onClick={() => handleSelectVisual(sceneId, vt.id)}
                    className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg border text-sm transition-colors ${
                      currentType === vt.id
                        ? 'border-zinc-900 bg-zinc-900 text-white'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    {currentType === vt.id ? (
                      <span className="h-4 w-4 rounded-full bg-white text-zinc-900 flex items-center justify-center text-[10px]">✓</span>
                    ) : null}
                    <span className="capitalize">{vt.label}</span>
                  </button>
                ))}
              </div>
            </Card>
          )
        })}
      </div>

      <div className="mt-6">
        <Button onClick={handleSaveVisuals} className="w-full sm:w-auto">
          <ArrowRight className="h-4 w-4 mr-2" aria-hidden="true" />
          Save Visual Selection & Continue
        </Button>
      </div>
    </div>
  )
}
