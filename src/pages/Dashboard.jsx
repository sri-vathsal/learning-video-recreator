import VideoInput from '../components/video/VideoInput'
import VideoAnalysis from '../components/video/VideoAnalysis'
import LoadingState from '../components/common/LoadingState'
import ProjectWorkspace from '../components/workflow/ProjectWorkspace'

export default function Dashboard({
  youtubeUrl,
  error,
  isLoading,
  analysis,
  projectCreated,
  currentStep,
  completedSteps,
  onUrlChange,
  onAnalyze,
  onUseExample,
  onCreateProject,
  onSelectStep,
  onContinueToScript,
  onContinueToStoryboard,
  onContinueToVisuals,
  onContinueToVoice,
  onContinueToEdit,
  onContinueToExport,
  onLeaveWorkspace,
  showWorkspace,
}) {
  if (showWorkspace && projectCreated && analysis) {
    return (
      <ProjectWorkspace
        projectName={analysis.projectName}
        sourceUrl={youtubeUrl}
        analysis={analysis}
        currentStep={currentStep}
        completedSteps={completedSteps}
        onSelectStep={onSelectStep}
        onContinueToScript={onContinueToScript}
        onContinueToStoryboard={onContinueToStoryboard}
        onContinueToVisuals={onContinueToVisuals}
        onContinueToVoice={onContinueToVoice}
        onContinueToEdit={onContinueToEdit}
        onContinueToExport={onContinueToExport}
        onBack={onLeaveWorkspace}
      />
    )
  }

  return (
    <div className="space-y-8">
      <section className="max-w-2xl">
        <p className="text-sm text-zinc-500">Turn old lessons into fresh learning experiences.</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          Recreate Learning Videos
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600">
          Paste an educational video and turn it into an original learning-video project.
        </p>
      </section>

      <VideoInput
        url={youtubeUrl}
        error={error}
        isLoading={isLoading}
        onUrlChange={onUrlChange}
        onAnalyze={onAnalyze}
        onUseExample={onUseExample}
      />

      {isLoading && (
        <LoadingState
          label="Preparing demo analysis"
          description="No video is downloaded or scraped. This pause only simulates a future analysis request."
        />
      )}

      {!isLoading && analysis && (
        <VideoAnalysis
          analysis={analysis}
          onCreateProject={onCreateProject}
          projectCreated={projectCreated}
        />
      )}
    </div>
  )
}
