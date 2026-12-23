import { useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

const KEY = 'how-ai-works-theme'

function readTheme(): Theme {
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'light' ? 'light' : 'dark'
}

export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) meta.setAttribute('content', theme)
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    /* private mode */
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document === 'undefined' ? 'dark' : readTheme(),
  )

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
        applyTheme(event.newValue)
        setTheme(event.newValue)
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
  }

  return { theme, toggle }
}
