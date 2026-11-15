import ffmpeg from 'fluent-ffmpeg'
import path from 'path'
import fs from 'fs/promises'

/**
 * Set ffmpeg path if provided via env, otherwise rely on system ffmpeg.
 */
export function initFFmpeg() {
  const ffmpegPath = process.env.FFMPEG_PATH
  if (ffmpegPath) {
    ffmpeg.setFfmpegPath(ffmpegPath)
    console.log('[ffmpeg] ffmpeg path set:', ffmpegPath)
  }
}

/**
 * Check if ffmpeg is available on the system.
 */
export async function checkFFmpeg() {
  return new Promise((resolve) => {
    ffmpeg.getAvailableEncoders((err, encoders) => {
      if (err) {
        console.warn('[ffmpeg] ffmpeg not available:', err.message)
        resolve(false)
        return
      }
      const hasH264 = encoders.some((e) => e.name.includes('libx264'))
      console.log('[ffmpeg] ffmpeg available, h264 encoder:', hasH264)
      resolve(hasH264)
    })
  })
}

/**
 * Assemble a video from visual assets + TTS audio per scene.
 * scenes: [{ id, visualPath, audioPath, narration, durationSec }]
 * outputPath: where to write final MP4
 */
export async function assembleVideo({ scenes, outputPath }) {
  return new Promise(async (resolve, reject) => {
    if (!scenes || scenes.length === 0) {
      reject(new Error('No scenes to assemble'))
      return
    }

    // Ensure output directory exists
    const outputDir = path.dirname(outputPath)
    await fs.mkdir(outputDir, { recursive: true })

    const inputs = []
    const filterParts = []
    const audioInputs = []

    scenes.forEach((scene, i) => {
      inputs.push({ input: scene.visualPath })
      inputs.push({ input: scene.audioPath })
      // Scale video to 1280x720, loop to match audio duration
      filterParts.push(
        `[${i * 2}:v]scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=30,trim=duration=${scene.durationSec},setpts=PTS-STARTPTS[v${i}];`
      )
      filterParts.push(
        `[${i * 2 + 1}:a]atrim=duration=${scene.durationSec},asetpts=PTS-STARTPTS[a${i}];`
      )
      audioInputs.push(`[a${i}]`)
    })

    const concatInputs = scenes.map((_, i) => `[v${i}][a${i}]`).join('')
    const filterComplex = `${filterParts.join('')}${concatInputs}concat=n=${scenes.length}:v=1:a=1[outv][outa]`

    const command = ffmpeg()

    inputs.forEach(({ input }) => command.input(input))

    command
      .complexFilter(filterComplex, ['outv', 'outa'])
      .output(outputPath)
      .videoCodec('libx264')
      .audioCodec('aac')
      .format('mp4')
      .on('start', (cmd) => console.log('[ffmpeg] start:', cmd))
      .on('progress', (p) => {
        if (p.percent) console.log(`[ffmpeg] progress: ${p.percent.toFixed(1)}%`)
      })
      .on('end', () => {
        console.log('[ffmpeg] end:', outputPath)
        resolve(outputPath)
      })
      .on('error', (err) => {
        console.error('[ffmpeg] error:', err.message)
        reject(err)
      })
      .run()
  })
}

/**
 * Extract audio from a video file.
 */
export async function extractAudio({ inputPath, outputPath }) {
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .output(outputPath)
      .audioCodec('libmp3lame')
      .format('mp3')
      .on('end', () => resolve(outputPath))
      .on('error', (err) => reject(err))
      .run()
  })
}

/**
 * Get video duration in seconds.
 */
export async function getDuration(inputPath) {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(inputPath, (err, metadata) => {
      if (err) return reject(err)
      resolve(metadata.format.duration)
    })
  })
}
