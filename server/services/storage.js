import { promises as fs } from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'

const STORAGE_ROOT = path.resolve(process.env.STORAGE_ROOT || './storage')
let initialized = false

export function initStorage() {
  // Create storage directory
  fs.mkdir(STORAGE_ROOT, { recursive: true }).catch(() => {})
  initialized = true
  console.log('[storage] Local filesystem initialized', { root: STORAGE_ROOT })
}

export function isStorageReady() {
  return initialized
}

/**
 * Save a file buffer to local storage. Returns the object key.
 */
export async function uploadFile({ buffer, key, contentType }) {
  if (!initialized) throw new Error('Storage not initialized')

  const filePath = path.join(STORAGE_ROOT, key)
  await fs.mkdir(path.dirname(filePath), { recursive: true })
  await fs.writeFile(filePath, buffer)

  return key
}

/**
 * Get a local file URL (served via Express static or direct path).
 */
export async function getFileUrl({ key }) {
  return `/storage/${key}`
}

/**
 * Get the local file path for reading/streaming.
 */
export async function getFilePath({ key }) {
  return path.join(STORAGE_ROOT, key)
}

/**
 * Delete a file from local storage.
 */
export async function deleteFile({ key }) {
  if (!initialized) throw new Error('Storage not initialized')

  const filePath = path.join(STORAGE_ROOT, key)
  await fs.unlink(filePath).catch(() => {})
}

/**
 * Generate a unique storage key for a project asset.
 */
export function projectKey({ projectId, type, filename }) {
  const id = uuidv4().slice(0, 8)
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '_')
  return `projects/${projectId}/${type}/${id}_${safeName}`
}

export { STORAGE_ROOT as bucketName }