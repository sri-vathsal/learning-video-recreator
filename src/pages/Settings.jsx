import Card from '../components/common/Card'

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Settings</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Account, voice, and export preferences will live here in a later phase.
        </p>
      </div>
      <Card className="p-5">
        <p className="text-sm font-medium text-zinc-900">Not available yet</p>
        <p className="mt-1 text-sm text-zinc-500">
          This phase is frontend-only. No API keys or account settings are required.
        </p>
      </Card>
    </div>
  )
}
