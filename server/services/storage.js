import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { v4 as uuidv4 } from 'uuid'

let s3Client = null
let bucketName = null
let publicUrl = null

export function initStorage() {
  const endpoint = process.env.S3_ENDPOINT
  const region = process.env.S3_REGION || 'auto'
  const accessKeyId = process.env.S3_ACCESS_KEY_ID
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY
  bucketName = process.env.S3_BUCKET
  publicUrl = process.env.S3_PUBLIC_URL

  if (!endpoint || !accessKeyId || !secretAccessKey || !bucketName) {
    console.warn('[storage] S3/R2 not fully configured - storage operations will fail until env vars are set')
    return
  }

  s3Client = new S3Client({
    endpoint,
    region,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
    // R2 is S3-compatible; force path-style addressing
    forcePathStyle: !!endpoint.includes('r2.cloudflarestorage.com'),
  })

  console.log('[storage] S3/R2 initialized', { bucket: bucketName })
}

export function isStorageReady() {
  return !!s3Client
}

/**
 * Upload a file buffer to storage. Returns the object key.
 */
export async function uploadFile({ buffer, key, contentType }) {
  if (!s3Client) throw new Error('Storage not initialized')

  await s3Client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: buffer,
      ContentType: contentType,
    })
  )

  return key
}

/**
 * Get a signed URL for downloading/viewing an object (expires in 1 hour by default).
 */
export async function getSignedDownloadUrl({ key, expiresIn = 3600 }) {
  if (!s3Client) throw new Error('Storage not initialized')

  const command = new GetObjectCommand({ Bucket: bucketName, Key: key })
  return getSignedUrl(s3Client, command, { expiresIn })
}

/**
 * Get a public URL if configured, otherwise a signed download URL.
 */
export async function getFileUrl({ key }) {
  if (publicUrl) {
    return `${publicUrl}/${key}`
  }
  return getSignedDownloadUrl({ key })
}

/**
 * Delete an object from storage.
 */
export async function deleteFile({ key }) {
  if (!s3Client) throw new Error('Storage not initialized')

  await s3Client.send(
    new DeleteObjectCommand({ Bucket: bucketName, Key: key })
  )
}

/**
 * Generate a unique storage key for a project asset.
 */
export function projectKey({ projectId, type, filename }) {
  const id = uuidv4().slice(0, 8)
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '_')
  return `projects/${projectId}/${type}/${id}_${safeName}`
}

export { bucketName, publicUrl }
