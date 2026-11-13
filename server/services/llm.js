import { OpenAI } from 'openai'

let openai = null

export function initOpenAI() {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey || apiKey === 'your_openai_api_key') {
    console.warn('[llm] OPENAI_API_KEY not configured - LLM calls will fail until set')
    return
  }
  openai = new OpenAI({ apiKey })
  console.log('[llm] OpenAI client initialized')
}

export function isOpenAIReady() {
  return !!openai
}

/**
 * Generate a learning-video script from a YouTube transcript.
 * Returns { title, topic, keyConcepts, suggestedRecreation, scenes: [{ id, title, narration, durationSec }] }
 */
export async function generateScript({ transcript, videoTitle, projectName }) {
  if (!openai) throw new Error('OpenAI not configured')

  const systemPrompt = `You are an instructional designer and learning-video scriptwriter.
Given a YouTube transcript, rewrite it into an original, engaging educational video script for a learning-video recreation.
Do NOT copy the transcript verbatim. Create an original script that teaches the same topic in a fresh, example-driven way.

Output JSON only, with this exact schema:
{
  "title": "string",
  "topic": "string",
  "keyConcepts": ["string", ...],
  "suggestedRecreation": "string",
  "projectName": "string",
  "scenes": [
    { "id": "string", "title": "string", "narration": "string", "durationSec": number }
  ]
}

The script should be broken into 4-8 scenes. Each scene has a title, narration (what the voiceover says), and estimated duration in seconds.`

  const userPrompt = `Source video title: ${videoTitle || 'YouTube video'}
Project name: ${projectName || 'Learning Video Recreation'}

Transcript:
${transcript}`

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  })

  const content = completion.choices[0].message.content
  return JSON.parse(content)
}

/**
 * Generate a storyboard from a script.
 * Returns { scenes: [{ id, title, narration, visualSuggestion, durationSec }] }
 */
export async function generateStoryboard({ script }) {
  if (!openai) throw new Error('OpenAI not configured')

  const systemPrompt = `You are a storyboard artist for educational videos.
Given a learning-video script with scenes, create a storyboard: for each scene, suggest a concrete visual that illustrates the narration.

Output JSON only:
{
  "scenes": [
    {
      "id": "string",
      "title": "string",
      "narration": "string",
      "visualSuggestion": "string",
      "durationSec": number,
      "visualType": "stock-footage" | "ai-image" | "screen-recording" | "animation"
    }
  ]
}

Be specific and practical about what visual would appear on screen for each scene.`

  const userPrompt = `Script:
${JSON.stringify(script, null, 2)}`

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  })

  const content = completion.choices[0].message.content
  return JSON.parse(content)
}
