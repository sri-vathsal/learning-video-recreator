import { ElevenLabsClient } from 'elevenlabs'

let elevenlabs = null

export function initTTS() {
  const apiKey = process.env.ELEVENLABS_API_KEY
  if (!apiKey || apiKey === 'your_elevenlabs_api_key') {
    console.warn('[tts] ELEVENLABS_API_KEY not configured - TTS will fail until set')
    return
  }
  try {
    elevenlabs = new ElevenLabsClient({ apiKey })
    console.log('[tts] ElevenLabs client initialized')
  } catch (e) {
    console.warn('[tts] Failed to initialize ElevenLabs:', e.message)
  }
}

export function isTTSReady() {
  return !!elevenlabs
}

/**
 * Generate TTS audio for a text string.
 * Returns { audioBuffer: Buffer, contentType: string }
 */
export async function generateTTS({ text, voiceId, modelId = 'eleven_multilingual_v2' }) {
  if (!elevenlabs) throw new Error('ElevenLabs not configured')

  const voice = voiceId || process.env.ELEVENLABS_VOICE_ID || '21m00TcmwTlvZDkR7cJD'

  const audioStream = await elevenlabs.textToSpeech.convert(voice, {
    text,
    model_id: modelId,
    output_format: 'mp3_44100_128',
  })

  // Collect stream into a buffer
  const chunks = []
  for await (const chunk of audioStream) {
    chunks.push(chunk)
  }
  const audioBuffer = Buffer.concat(chunks)

  return { audioBuffer, contentType: 'audio/mpeg' }
}
