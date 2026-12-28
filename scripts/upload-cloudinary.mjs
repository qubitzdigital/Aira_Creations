/**
 * Uploads the Drive selections in public/media to Cloudinary under airaa/<folder>/<name>.
 * Runs on your machine only; credentials are read from the environment or .env.local
 * and never reach the website.
 *
 *   npm run media:upload -- --dry-run   list what would be uploaded
 *   npm run media:upload                upload
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const envFile = path.join(root, '.env.local')
if (existsSync(envFile)) process.loadEnvFile(envFile)

const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env
const dryRun = process.argv.includes('--dry-run')
const manifest = JSON.parse(readFileSync(path.join(root, 'src/data/driveMedia.json'), 'utf8'))

if (!dryRun && !(cloud && key && secret)) {
  console.error('Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET (see .env.example).')
  process.exit(1)
}

for (const [name, { folder, widths }] of Object.entries(manifest)) {
  const file = path.join(root, 'public/media', folder, `${name}-${widths.at(-1)}.webp`)
  const publicId = `airaa/${folder}/${name}`
  if (dryRun) {
    console.log(publicId)
    continue
  }
  const params = { overwrite: 'false', public_id: publicId, timestamp: String(Math.floor(Date.now() / 1000)) }
  const toSign = Object.entries(params).map(([k, v]) => `${k}=${v}`).join('&')
  const body = new FormData()
  for (const [k, v] of Object.entries(params)) body.set(k, v)
  body.set('api_key', key)
  body.set('signature', createHash('sha1').update(toSign + secret).digest('hex'))
  body.set('file', new Blob([readFileSync(file)], { type: 'image/webp' }), path.basename(file))
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body })
  const json = await res.json()
  if (!res.ok) {
    console.error(`✗ ${publicId}: ${json.error?.message}`)
    process.exitCode = 1
  } else console.log(`✓ ${publicId}`)
}

if (!dryRun && !process.exitCode) console.log(`\nNow set VITE_CLOUDINARY_DRIVE_CLOUD=${cloud} and rebuild.`)
