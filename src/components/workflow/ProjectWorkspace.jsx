import { ArrowLeft } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'
import WorkflowSteps from './WorkflowSteps'
import ScriptStep from './ScriptStep'
import StoryboardStep from './StoryboardStep'
import VisualsStep from './VisualsStep'
import VoiceStep from './VoiceStep'
import EditStep from './EditStep'
import ExportStep from './ExportStep'

export default function ProjectWorkspace({
  projectName,
  sourceUrl,
  analysis,
  currentStep,
  completedSteps,
  onSelectStep,
  onContinueToScript,
  onContinueToStoryboard,
  onContinueToVisuals,
  onContinueToVoice,
  onContinueToEdit,
  onContinueToExport,
  onBack,
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Project</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
            {projectName}
          </h1>
        </div>
        <Button variant="secondary" onClick={onBack} className="self-start">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to dashboard
        </Button>
      </div>

      <WorkflowSteps
        currentStep={currentStep}
        completedSteps={completedSteps}
        onSelectStep={onSelectStep}
      />

      {currentStep === 'analyze' ? (
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-1">
            <h2 className="text-sm font-semibold text-zinc-900">Source Video</h2>
            <p className="mt-2 break-all text-sm text-zinc-600">{sourceUrl}</p>
          </Card>

          <Card className="p-5 lg:col-span-2">
            <h2 className="text-sm font-semibold text-zinc-900">Analysis</h2>
            <p className="mt-1 text-xs font-medium tracking-wide text-amber-700 uppercase">
              Demo analysis
            </p>
            <div className="mt-4 space-y-4">
              <div>
                <h3 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                  Detected Topic
                </h3>
                <p className="mt-1 text-sm text-zinc-800">{analysis.topic}</p>
              </div>
              <div>
                <h3 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                  Key Concepts
                </h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-zinc-700">
                  {analysis.keyConcepts.map((concept) => (
                    <li key={concept}>{concept}</li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="mt-6">
              <Button onClick={onContinueToScript}>Continue to Script</Button>
            </div>
          </Card>
        </div>
      ) : currentStep === 'script' ? (
        <ScriptStep onContinueToStoryboard={onContinueToStoryboard} />
      ) : currentStep === 'storyboard' ? (
        <StoryboardStep onContinueToVisuals={onContinueToVisuals} />
      ) : currentStep === 'visuals' ? (
        <VisualsStep onContinueToVoice={onContinueToVoice} />
      ) : currentStep === 'voice' ? (
        <VoiceStep onContinueToEdit={onContinueToEdit} />
      ) : currentStep === 'edit' ? (
        <EditStep onContinueToExport={onContinueToExport} />
      ) : currentStep === 'export' ? (
        <ExportStep onBack={onBack} />
      ) : (
        <Card className="px-5 py-12 text-center">
          <p className="text-sm font-medium text-zinc-900">
            {currentStep.charAt(0).toUpperCase() + currentStep.slice(1)}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-500">
            Select a workflow step to continue.
          </p>
        </Card>
      )}
    </div>
  )
}
