import { useState, useEffect } from 'react'
import { Download, Loader2, ArrowLeft, CheckCircle2 } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'
import { checkExportStatus } from '../../lib/api'
import { useProjectStore } from '../../store/useProjectStore'

export default function ExportStep({ onBack }) {
  const { exportJobId, exportStatus, exportUrl, setExport } =
    useProjectStore()

  const [jobId] = useState(exportJobId || null)
  const [status, setStatus] = useState(exportStatus || null)
  const [downloadUrl, setDownloadUrl] = useState(exportUrl || null)

  useEffect(() => {
    if (!jobId) return
    const interval = setInterval(async () => {
      try {
        const data = await checkExportStatus(jobId)
        setStatus(data.status)
        if (data.downloadUrl) {
          setDownloadUrl(data.downloadUrl)
          setExport(jobId, data.status, data.downloadUrl)
        }
        if (data.status === 'completed' || data.status === 'failed') {
          clearInterval(interval)
        }
      } catch (err) {
        console.error('[export] poll error:', err.message)
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [jobId, setExport])

  function handleDownload() {
    if (!downloadUrl) return
    window.open(downloadUrl, '_blank')
  }

  if (!jobId) {
    return (
      <Card className="px-5 py-12 text-center">
        <Download className="mx-auto h-12 w-12 text-zinc-400 mb-4" aria-hidden="true" />
        <h2 className="text-sm font-semibold text-zinc-900">Export Video</h2>
        <p className="mt-1 max-w-md text-sm text-zinc-500">
          No export job found. Complete the Edit step first.
        </p>
        <div className="mt-6">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
            Back to Edit
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Phase 7 — Export
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">Export</h1>
        </div>
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
          Back to Edit
        </Button>
      </div>

      <Card className="p-6">
        <h3 className="text-sm font-semibold text-zinc-900 mb-4">Your Video</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg border border-zinc-200 bg-zinc-50">
            <div>
              <p className="text-xs font-medium text-zinc-500 uppercase">Job ID</p>
              <p className="text-sm font-mono text-zinc-700">{jobId}</p>
            </div>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
              status === 'completed'
                ? 'bg-green-100 text-green-700 border border-green-200'
                : status === 'failed'
                  ? 'bg-red-100 text-red-700 border border-red-200'
                  : 'bg-zinc-100 text-zinc-500 border border-zinc-200'
            }`}>
              {status === 'completed' && <CheckCircle2 className="h-3 w-3" />}
              {status || 'checking…'}
            </div>
          </div>

          {downloadUrl && (
            <Button onClick={handleDownload} className="w-full">
              <Download className="h-4 w-4 mr-2" aria-hidden="true" />
              Download MP4
            </Button>
          )}

          {!downloadUrl && status !== 'completed' && status !== 'failed' && (
            <div className="flex items-center gap-3">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span className="text-sm text-zinc-500">Rendering your video…</span>
            </div>
          )}
        </div>
      </Card>

      {status === 'failed' && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-800">Export failed. Try re-queuing from the Edit step.</p>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}
    </div>
  )
}
