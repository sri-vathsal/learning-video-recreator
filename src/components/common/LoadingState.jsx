export default function LoadingState({
  label = 'Working…',
  description = 'This is a short demo delay. No video is being downloaded or analyzed.',
}) {
  return (
    <div
      className="flex flex-col items-center gap-4 rounded-xl border border-zinc-200 bg-white px-6 py-10 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-900" />
      </div>
      <div>
        <p className="text-sm font-medium text-zinc-900">{label}</p>
        <p className="mt-1 max-w-sm text-sm text-zinc-500">{description}</p>
      </div>
      <div className="h-1 w-40 overflow-hidden rounded-full bg-zinc-100">
        <div className="loading-bar h-full origin-center rounded-full bg-zinc-900" />
      </div>
    </div>
  )
}
