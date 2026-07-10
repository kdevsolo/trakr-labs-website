import { useEffect } from 'react'

export default function RenderSignal() {
  useEffect(() => {
    document.dispatchEvent(new Event('render-event'))
  }, [])

  return null
}
