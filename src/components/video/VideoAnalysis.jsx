import { BadgeInfo } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'

export default function VideoAnalysis({ analysis, onCreateProject, projectCreated }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-start justify-between gap-4 border-b border-zinc-100 px-5 py-4 sm:px-6">
        <div>
          <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Video Analysis
          </p>
          <h3 className="mt-1 text-lg font-semibold text-zinc-900">Demo Analysis</h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
          <BadgeInfo className="h-3.5 w-3.5" aria-hidden="true" />
          Not a real analysis
        </span>
      </div>

      <div className="space-y-6 px-5 py-5 sm:px-6">
        <dl className="grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Title</dt>
            <dd className="mt-1 text-sm text-zinc-900">{analysis.title}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Source</dt>
            <dd className="mt-1 text-sm text-zinc-900">{analysis.source}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Status</dt>
            <dd className="mt-1 text-sm text-zinc-900">{analysis.status}</dd>
          </div>
        </dl>

        <section>
          <h4 className="text-sm font-semibold text-zinc-900">Detected Topic</h4>
          <p className="mt-1 text-sm text-zinc-600">{analysis.topic}</p>
        </section>

        <section>
          <h4 className="text-sm font-semibold text-zinc-900">Key Concepts</h4>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-zinc-700">
            {analysis.keyConcepts.map((concept) => (
              <li key={concept}>{concept}</li>
            ))}
          </ol>
        </section>

        <section>
          <h4 className="text-sm font-semibold text-zinc-900">Suggested Recreation</h4>
          <p className="mt-1 text-sm leading-relaxed text-zinc-600">
            {analysis.suggestedRecreation}
          </p>
        </section>

        <div className="flex flex-col gap-3 border-t border-zinc-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-500">
            This sample result is hardcoded for the UI. Real analysis will be added later.
          </p>
          <Button onClick={onCreateProject} disabled={projectCreated}>
            {projectCreated ? 'Project created' : 'Create Project'}
          </Button>
        </div>
      </div>
    </Card>
  )
}
