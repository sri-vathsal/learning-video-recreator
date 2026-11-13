const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'music.youtube.com',
  'youtu.be',
  'www.youtu.be',
])

export const EXAMPLE_YOUTUBE_URL = 'https://www.youtube.com/watch?v=dItUGF8GdTw'

export function isYouTubeUrl(value) {
  try {
    const url = new URL(value.trim())
    if (!['http:', 'https:'].includes(url.protocol)) {
      return false
    }

    const host = url.hostname.toLowerCase()
    if (!YOUTUBE_HOSTS.has(host)) {
      return false
    }

    if (host === 'youtu.be' || host === 'www.youtu.be') {
      return url.pathname.replace('/', '').length > 0
    }

    const path = url.pathname
    if (path === '/watch') {
      return Boolean(url.searchParams.get('v'))
    }

    return (
      path.startsWith('/embed/') ||
      path.startsWith('/shorts/') ||
      path.startsWith('/live/') ||
      path.startsWith('/v/')
    )
  } catch {
    return false
  }
}

export function validateYouTubeInput(value) {
  const trimmed = value.trim()
  if (!trimmed) {
    return 'Enter a YouTube URL to continue.'
  }
  if (!isYouTubeUrl(trimmed)) {
    return 'That does not look like a YouTube URL. Use a full link such as https://www.youtube.com/watch?v=…'
  }
  return null
}
