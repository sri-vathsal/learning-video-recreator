import { useRef, useState } from 'react'
import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Settings from './pages/Settings'
import { DEMO_ANALYSIS } from './data/demoAnalysis'
import { EXAMPLE_YOUTUBE_URL, validateYouTubeInput } from './lib/youtube'

const ANALYSIS_DELAY_MS = 2000

function App() {
  const analysisTimer = useRef(null)
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [analysis, setAnalysis] = useState(null)
  const [projectCreated, setProjectCreated] = useState(false)
  const [showWorkspace, setShowWorkspace] = useState(false)
  const [currentStep, setCurrentStep] = useState('analyze')
  const [completedSteps, setCompletedSteps] = useState([])

  function handleUrlChange(value) {
    setYoutubeUrl(value)
    if (error) {
      setError('')
    }
  }

  function handleUseExample() {
    setYoutubeUrl(EXAMPLE_YOUTUBE_URL)
    setError('')
  }

  function handleAnalyze() {
    const validationError = validateYouTubeInput(youtubeUrl)
    if (validationError) {
      setError(validationError)
      setAnalysis(null)
      return
    }

    setError('')
    setIsLoading(true)
    setAnalysis(null)

    if (analysisTimer.current) {
      window.clearTimeout(analysisTimer.current)
    }

    analysisTimer.current = window.setTimeout(() => {
      setAnalysis(DEMO_ANALYSIS)
      setIsLoading(false)
    }, ANALYSIS_DELAY_MS)
  }

  function handleCreateProject() {
    setProjectCreated(true)
    setCurrentStep('analyze')
    setCompletedSteps([])
    setShowWorkspace(true)
    setCurrentPage('dashboard')
  }

  function handleContinueToScript() {
    setCompletedSteps((steps) =>
      steps.includes('analyze') ? steps : [...steps, 'analyze'],
    )
    setCurrentStep('script')
  }

  function handleContinueToStoryboard() {
    setCompletedSteps((steps) =>
      steps.includes('script') ? steps : [...steps, 'script'],
    )
    setCurrentStep('storyboard')
  }

  function handleContinueToVisuals() {
    setCompletedSteps((steps) =>
      steps.includes('storyboard') ? steps : [...steps, 'storyboard'],
    )
    setCurrentStep('visuals')
  }

  function handleContinueToVoice() {
    setCompletedSteps((steps) =>
      steps.includes('visuals') ? steps : [...steps, 'visuals'],
    )
    setCurrentStep('voice')
  }

  function handleContinueToEdit() {
    setCompletedSteps((steps) =>
      steps.includes('voice') ? steps : [...steps, 'voice'],
    )
    setCurrentStep('edit')
  }

  function handleContinueToExport() {
    setCompletedSteps((steps) =>
      steps.includes('edit') ? steps : [...steps, 'edit'],
    )
    setCurrentStep('export')
  }

  function handleSelectStep(stepId) {
    if (stepId === currentStep || completedSteps.includes(stepId)) {
      setCurrentStep(stepId)
    }
  }

  function handleNavigate(page) {
    setCurrentPage(page)
    if (page !== 'dashboard') {
      setShowWorkspace(false)
    }
  }

  return (
    <div className="min-h-svh bg-zinc-100">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {currentPage === 'dashboard' && (
          <Dashboard
            youtubeUrl={youtubeUrl}
            error={error}
            isLoading={isLoading}
            analysis={analysis}
            projectCreated={projectCreated}
            currentStep={currentStep}
            completedSteps={completedSteps}
            onUrlChange={handleUrlChange}
            onAnalyze={handleAnalyze}
            onUseExample={handleUseExample}
            onCreateProject={handleCreateProject}
            onSelectStep={handleSelectStep}
            onContinueToScript={handleContinueToScript}
            onContinueToStoryboard={handleContinueToStoryboard}
            onContinueToVisuals={handleContinueToVisuals}
            onContinueToVoice={handleContinueToVoice}
            onContinueToEdit={handleContinueToEdit}
            onContinueToExport={handleContinueToExport}
            onLeaveWorkspace={() => setShowWorkspace(false)}
            showWorkspace={showWorkspace}
          />
        )}
        {currentPage === 'projects' && (
          <Projects
            project={
              projectCreated && analysis
                ? { name: analysis.projectName }
                : null
            }
            onOpenProject={() => {
              setShowWorkspace(true)
              setCurrentPage('dashboard')
            }}
          />
        )}
        {currentPage === 'settings' && <Settings />}
      </main>
    </div>
  )
}

export default App
