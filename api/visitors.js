/* global process */
import { Redis } from '@upstash/redis'

const VISITOR_KEY = 'trakr:visitors'

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null

  return new Redis({ url, token })
}

export default async function handler(req, res) {
  const redis = getRedis()
  if (!redis) {
    return res.status(503).json({ error: 'Visitor counter is not configured' })
  }

  try {
    if (req.method === 'GET') {
      const count = (await redis.get(VISITOR_KEY)) ?? 0
      return res.status(200).json({ count: Number(count) })
    }

    if (req.method === 'POST') {
      const count = await redis.incr(VISITOR_KEY)
      return res.status(200).json({ count: Number(count) })
    }

    res.setHeader('Allow', 'GET, POST')
    return res.status(405).json({ error: 'Method not allowed' })
  } catch {
    return res.status(503).json({ error: 'Visitor counter unavailable' })
  }
}
