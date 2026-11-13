import { YoutubeTranscript, fetchTranscript } from 'youtube-transcript'

/**
 * Extract the video ID from a YouTube URL.
 * Supports watch?v=, youtu.be/, embed/, shorts/, live/, /v/
 */
export function extractVideoId(url) {
  try {
    const u = new URL(url.trim())
    const host = u.hostname.toLowerCase()

    if (host === 'youtu.be' || host === 'www.youtu.be') {
      return u.pathname.replace(/^\//, '') || null
    }

    if (host.includes('youtube.com')) {
      if (u.pathname === '/watch') return u.searchParams.get('v') || null
      if (u.pathname.startsWith('/embed/')) return u.pathname.split('/')[2] || null
      if (u.pathname.startsWith('/shorts/')) return u.pathname.split('/')[2] || null
      if (u.pathname.startsWith('/live/')) return u.pathname.split('/')[2] || null
      if (u.pathname.startsWith('/v/')) return u.pathname.split('/')[2] || null
    }
    return null
  } catch {
    return null
  }
}

/**
 * Fetch transcript for a YouTube video ID.
 * Returns array of { text, offset, duration } or throws.
 */
export async function getTranscript(videoId) {
  const transcript = await YoutubeTranscript.fetchTranscript(videoId)
  return transcript
}

/**
 * Fetch transcript and combine into a single plain text string with timestamps.
 */
export async function getTranscriptText(videoId) {
  const transcript = await getTranscript(videoId)

  const lines = transcript.map((item) => {
    const minutes = Math.floor(item.offset / 60)
    const seconds = Math.floor(item.offset % 60)
    const ts = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    return `[${ts}] ${item.text}`
  })

  return {
    items: transcript,
    text: lines.join('\n'),
  }
}
