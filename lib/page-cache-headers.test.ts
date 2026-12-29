import { unstable_getResponseFromNextConfig } from 'next/experimental/testing/server'
import { describe, expect, it } from 'vitest'
import config from '../next.config'

async function cacheControlFor(path: string): Promise<string | null> {
  const response = await unstable_getResponseFromNextConfig({
    url: `http://127.0.0.1${path}`,
    nextConfig: config,
  })
  return response.headers.get('cache-control')
}

describe('page cache headers', () => {
  it.each(['/', '/login', '/dashboard', '/payin', '/settings/extension-devices', '/healthcheck'])(
    'never lets a shared cache store the page %s',
    async (path) => {
      expect(await cacheControlFor(path)).toContain('no-store')
    },
  )

  it.each([
    '/_next/static/chunks/main.js',
    '/favicon.ico',
    '/icon.png',
    '/brand/safepay247-mark.png',
    '/robots.txt',
    '/api/v1/payin',
    '/health',
    '/health/ready',
  ])('leaves the caching of %s alone', async (path) => {
    expect(await cacheControlFor(path)).toBeNull()
  })
})
