import { useEffect, useState } from 'react'

function current(): string {
  const h = window.location.hash.replace(/^#/, '')
  return h || '/'
}

export function navigate(path: string) {
  if (current() === path) return
  window.location.hash = path
  window.scrollTo({ top: 0 })
}

export function useRoute(): string {
  const [r, setR] = useState(current)
  useEffect(() => {
    const on = () => setR(current())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return r
}
