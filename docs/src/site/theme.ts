import { useCallback, useSyncExternalStore } from 'react'

function subscribe (cb: () => void) {
  const observer = new MutationObserver(cb)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

export function useTheme () {
  const dark = useSyncExternalStore(subscribe, () => document.documentElement.classList.contains('dark'), () => false)
  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { /* private mode */ }
  }, [])
  return { dark, toggle }
}
