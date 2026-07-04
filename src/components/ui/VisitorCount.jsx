import { useEffect, useState } from 'react'

const SESSION_KEY = 'trakr_visit_recorded'

async function fetchCount(method) {
  const res = await fetch('/api/visitors', { method })
  if (!res.ok) return null
  const data = await res.json()
  return typeof data.count === 'number' ? data.count : null
}

export default function VisitorCount({ className, icon: Icon, iconClassName }) {
  const [count, setCount] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const hasRecordedVisit = sessionStorage.getItem(SESSION_KEY)
        const nextCount = hasRecordedVisit
          ? await fetchCount('GET')
          : await fetchCount('POST')

        if (cancelled || nextCount == null) return

        setCount(nextCount)
        if (!hasRecordedVisit) {
          sessionStorage.setItem(SESSION_KEY, '1')
        }
      } catch {
        // Counter unavailable locally or before Redis is configured.
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [])

  if (count == null) return null

  return (
    <span
      className={[
        'text-xs text-gray-500',
        Icon && 'inline-flex items-center gap-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {Icon ? <Icon size={13} className={iconClassName} aria-hidden /> : null}
      {count.toLocaleString()} visitors
    </span>
  )
}
