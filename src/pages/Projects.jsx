import { FolderOpen } from 'lucide-react'
import Button from '../components/common/Button'
import Card from '../components/common/Card'

export default function Projects({ project, onOpenProject }) {
  if (!project) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Projects</h1>
          <p className="mt-2 text-sm text-zinc-500">
            Recreated learning videos will appear here after you create a project.
          </p>
        </div>
        <Card className="flex flex-col items-center px-6 py-16 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50">
            <FolderOpen className="h-5 w-5 text-zinc-500" aria-hidden="true" />
          </span>
          <p className="mt-4 text-sm font-medium text-zinc-900">No projects yet</p>
          <p className="mt-1 max-w-sm text-sm text-zinc-500">
            Start from the dashboard by pasting a YouTube URL and creating a recreation
            project from the demo analysis.
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Projects</h1>
        <p className="mt-2 text-sm text-zinc-500">In-progress recreations stored in this session only.</p>
      </div>
      <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-900">{project.name}</p>
          <p className="mt-1 text-sm text-zinc-500">Status: Demo analysis</p>
        </div>
        <Button onClick={onOpenProject}>Open workspace</Button>
      </Card>
    </div>
  )
}
