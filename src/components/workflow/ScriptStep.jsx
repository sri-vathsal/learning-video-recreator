import { useState } from 'react'
import { FileText, Play, Loader2, ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'
import { fetchTranscript, generateScript } from '../../lib/api'
import { useProjectStore } from '../../store/useProjectStore'

export default function ScriptStep({ onContinueToStoryboard }) {
  const { sourceUrl, videoTitle, setTranscript, setScript, setLoading, setError, projectName } =
    useProjectStore()

  const [isGenerating, setIsGenerating] = useState(false)
  const [script, setScriptLocal] = useState(null)
  const [transcript, setTranscriptLocal] = useState(null)

  async function handleGenerateScript() {
    if (!sourceUrl) {
      setError('No source video URL found')
      return
    }

    setIsGenerating(true)
    setLoading(true)
    setError(null)

    try {
      // Step 1: Fetch transcript
      const transcriptData = await fetchTranscript(sourceUrl)
      setTranscriptLocal(transcriptData)
      setTranscript(transcriptData.text)

      // Step 2: Generate script from transcript
      const scriptData = await generateScript({
        transcript: transcriptData.text,
        videoTitle: videoTitle || 'YouTube video',
        projectName: projectName || 'Learning Video Recreation',
      })
      setScriptLocal(scriptData)
      setScript(scriptData)
    } catch (err) {
      setError(err.message || 'Failed to generate script')
    } finally {
      setIsGenerating(false)
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Phase 2 — Script</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">Generate Script</h1>
        </div>
        <Button variant="secondary" onClick={() => onContinueToStoryboard?.()} disabled={!script}>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          Continue to Storyboard
        </Button>
      </div>

      {!script && !isGenerating ? (
        <Card className="px-5 py-12 text-center">
          <FileText className="mx-auto h-12 w-12 text-zinc-400 mb-4" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-zinc-900">Generate your learning script</h2>
          <p className="mt-1 max-w-md text-sm text-zinc-500">
            Turn the YouTube transcript into an original, example-driven educational script.
          </p>
          <div className="mt-6">
            <Button onClick={handleGenerateScript} className="w-full sm:w-auto">
              <Play className="h-4 w-4 mr-2" aria-hidden="true" />
              Generate Script
            </Button>
          </div>
        </Card>
      ) : (
        <>
          {isGenerating && (
            <Card className="px-5 py-12 text-center">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-zinc-900 mb-4" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-zinc-900">Generating script…</h2>
              <p className="mt-1 text-sm text-zinc-500">
                Fetching transcript and generating your learning script with local AI (Ollama).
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

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {script && transcript && (
            <>
              <div className="grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-1">
                  <h2 className="text-sm font-semibold text-zinc-900">Script Details</h2>
                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Title</p>
                      <p className="text-sm text-zinc-900">{script.title}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Topic</p>
                      <p className="text-sm text-zinc-900">{script.topic}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                        Project Name
                      </p>
                      <p className="text-sm text-zinc-900">{script.projectName}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                        Word Count
                      </p>
                      <p className="text-sm text-zinc-900">
                        {script.scenes?.reduce((acc, s) => acc + (s.narration?.split(/\s+/).length || 0), 0) || 0}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                      Suggested Recreation
                    </p>
                    <p className="mt-1 text-sm text-zinc-600">{script.suggestedRecreation}</p>
                  </div>
                </Card>

                <Card className="lg:col-span-2">
                  <h2 className="text-sm font-semibold text-zinc-900">Key Concepts</h2>
                  <div className="mt-2 space-y-2">
                    {script.keyConcepts?.map((concept, i) => (
                      <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-200 bg-white text-sm text-zinc-700">
                        <span className="text-zinc-400">{i + 1}</span>
                        <span>{concept}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="lg:col-span-2">
                  <h2 className="text-sm font-semibold text-zinc-900">Scenes</h2>
                  <div className="mt-4 space-y-3">
                    {script.scenes?.map((scene, i) => (
                      <Card key={scene.id || i} className="p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-zinc-500">Scene {i + 1}</span>
                          <span className="ml-auto text-xs font-medium text-zinc-400">
                            {scene.durationSec}s
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-zinc-900">{scene.title}</h3>
                        <p className="mt-1 text-sm text-zinc-600">{scene.narration}</p>
                      </Card>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="mt-6">
                <Button onClick={() => onContinueToStoryboard?.()}>
                  <ArrowRight className="h-4 w-4 mr-2" aria-hidden="true" />
                  Continue to Storyboard
                </Button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}
