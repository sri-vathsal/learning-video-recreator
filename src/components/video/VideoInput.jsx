import { Link2 } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'
import { EXAMPLE_YOUTUBE_URL } from '../../lib/youtube'

export default function VideoInput({
  url,
  error,
  isLoading,
  onUrlChange,
  onAnalyze,
  onUseExample,
}) {
  return (
    <Card className="p-5 sm:p-6">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onAnalyze()
        }}
        className="space-y-4"
      >
        <label htmlFor="youtube-url" className="block text-sm font-medium text-zinc-900">
          YouTube URL
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative min-w-0 flex-1">
            <Link2
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              id="youtube-url"
              type="url"
              value={url}
              onChange={(event) => onUrlChange(event.target.value)}
              placeholder="Paste YouTube video URL..."
              autoComplete="off"
              disabled={isLoading}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'youtube-url-error' : 'youtube-url-help'}
              className={`w-full rounded-lg border bg-white py-2.5 pr-3 pl-10 text-sm text-zinc-900 outline-none transition-shadow placeholder:text-zinc-400 focus:ring-2 focus:ring-zinc-900/10 disabled:bg-zinc-50 ${
                error ? 'border-red-300 focus:border-red-400' : 'border-zinc-200 focus:border-zinc-400'
              }`}
            />
          </div>
          <Button type="submit" disabled={isLoading} className="sm:min-w-[148px]">
            {isLoading ? 'Analyzing…' : 'Analyze Video'}
          </Button>
        </div>
        {error ? (
          <p id="youtube-url-error" className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : (
          <p id="youtube-url-help" className="text-sm text-zinc-500">
            Start with a YouTube educational video. We&apos;ll analyze it and build your
            recreation step by step.
          </p>
        )}
        <div className="flex flex-col gap-1 border-t border-zinc-100 pt-4 text-sm sm:flex-row sm:items-center sm:gap-2">
          <span className="text-zinc-500">Example:</span>
          <button
            type="button"
            onClick={onUseExample}
            className="truncate text-left text-zinc-700 underline-offset-2 hover:text-zinc-900 hover:underline"
          >
            {EXAMPLE_YOUTUBE_URL}
          </button>
        </div>
      </form>
    </Card>
  )
}
