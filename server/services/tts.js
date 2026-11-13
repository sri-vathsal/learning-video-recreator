import { EdgeTTS } from '@andresaya/edge-tts'

let tts = null
let voice = null

export function initTTS() {
  try {
    voice = process.env.TTS_VOICE || 'en-US-AnaNeural'
    tts = new EdgeTTS()
    console.log(`[tts] Edge TTS initialized (provider=edge-tts, voice=${voice})`)
  } catch (e) {
    console.warn('[tts] Failed to initialize Edge TTS:', e.message)
  }
}

export function isTTSReady() {
  return !!tts
}

export function getTTSProvider() {
  return 'edge-tts'
}

/**
 * Generate TTS audio for a text string using Microsoft Edge TTS (free, no API key).
 * Returns { audioBuffer: Buffer, contentType: string }
 */
export async function generateTTS({ text, voiceId, modelId = null }) {
  if (!tts) throw new Error('Edge TTS not configured')

  const selectedVoice = voiceId || voice || process.env.TTS_VOICE || 'en-US-AnaNeural'

  const result = await tts.generate(text, selectedVoice, {
    outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
  })

  const audioBuffer = Buffer.from(result.audio)
  return { audioBuffer, contentType: 'audio/mpeg' }
}
