const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001/api'

// Default timeout: 2 minutes for most requests, 3 minutes for Ollama LLM calls
const DEFAULT_TIMEOUT = 120000
const LLM_TIMEOUT = 180000

async function request(path, options = {}, timeout = DEFAULT_TIMEOUT) {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeout)

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      signal: controller.signal,
      ...options,
    })

    clearTimeout(id)

    if (!res.ok) {
      const errorText = await res.text().catch(() => '')
      throw new Error(errorText || `Request failed: ${res.status}`)
    }

    const contentType = res.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      return res.json()
    }
    return res.arrayBuffer()
  } catch (err) {
    clearTimeout(id)
    if (err.name === 'AbortError') {
      throw new Error(`Request timed out after ${timeout / 1000}s. The local AI (Ollama) may be slow or unavailable.`)
    }
    throw err
  }
}

/**
 * Fetch transcript for a YouTube URL.
 */
export async function fetchTranscript(url) {
  return request('/transcript', {
    method: 'POST',
    body: JSON.stringify({ url }),
  })
}

/**
 * Generate a learning script from a transcript.
 */
export async function generateScript({ transcript, videoTitle, projectName }) {
  return request('/script', {
    method: 'POST',
    body: JSON.stringify({ transcript, videoTitle, projectName }),
  }, LLM_TIMEOUT)
}

/**
 * Generate a storyboard from a script.
 */
export async function generateStoryboard({ script }) {
  return request('/storyboard', {
    method: 'POST',
    body: JSON.stringify({ script }),
  }, LLM_TIMEOUT)
}

/**
 * Generate TTS audio for text. Returns an ArrayBuffer (MP3) or { storageKey, contentType }.
 */
export async function generateTTS({ text, voiceId, projectId, sceneId }) {
  return request('/voice', {
    method: 'POST',
    body: JSON.stringify({ text, voiceId, projectId, sceneId }),
  })
}

/**
 * Queue an edit/export job.
 */
export async function queueEditJob({ projectId, scenes, outputPath }) {
  return request('/edit', {
    method: 'POST',
    body: JSON.stringify({ projectId, scenes, outputPath }),
  })
}

/**
 * Check export job status.
 */
export async function checkExportStatus(jobId) {
  return request(`/export/${jobId}`, { method: 'GET' })
}
