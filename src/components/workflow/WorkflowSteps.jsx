import { Check, Lock } from 'lucide-react'
import { WORKFLOW_STEPS } from '../../data/workflow'

export default function WorkflowSteps({ currentStep, completedSteps, onSelectStep }) {
  return (
    <ol className="flex gap-2 overflow-x-auto pb-1">
      {WORKFLOW_STEPS.map((step, index) => {
        const isCurrent = step.id === currentStep
        const isComplete = completedSteps.includes(step.id)
        const isLocked = !isCurrent && !isComplete

        return (
          <li key={step.id} className="min-w-fit">
            <button
              type="button"
              disabled={isLocked}
              onClick={() => onSelectStep(step.id)}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                isCurrent
                  ? 'border-zinc-900 bg-zinc-900 text-white'
                  : isComplete
                    ? 'border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50'
                    : 'cursor-not-allowed border-zinc-200 bg-zinc-50 text-zinc-400'
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-medium ${
                  isCurrent
                    ? 'bg-white/15'
                    : isComplete
                      ? 'bg-zinc-100 text-zinc-800'
                      : 'bg-zinc-200/80'
                }`}
              >
                {isComplete ? <Check className="h-3 w-3" /> : isLocked ? <Lock className="h-3 w-3" /> : index + 1}
              </span>
              <span className="font-medium whitespace-nowrap">{step.label}</span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}
