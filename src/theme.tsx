import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'aetheron-theme'
const THEME_COLOR = { dark: '#080b12', light: '#f7f9fc' } as const

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function storedTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'dark' || value === 'light' ? value : null
  } catch {
    return null
  }
}

function initialTheme(): Theme {
  if (typeof window === 'undefined' || typeof document === 'undefined') return 'dark'
  const attribute = document.documentElement.dataset.theme
  if (attribute === 'dark' || attribute === 'light') return attribute
  return storedTheme() ?? systemTheme()
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
}

type ThemeContextValue = {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Keep the first client render identical to the server render. The inline
  // bootstrap in index.html has already applied the stored/system theme to the
  // document, so this state only needs to catch up after hydration.
  const [theme, setThemeState] = useState<Theme>('dark')
  const [ready, setReady] = useState(false)

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* Storage can be unavailable in private browsing; the theme still applies. */
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }, [theme, setTheme])

  useEffect(() => {
    setThemeState(initialTheme())
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) applyTheme(theme)
  }, [theme, ready])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const followSystem = () => {
      if (!storedTheme()) setThemeState(media.matches ? 'light' : 'dark')
    }
    const syncStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return
      if (event.newValue === 'dark' || event.newValue === 'light') setThemeState(event.newValue)
    }
    media.addEventListener('change', followSystem)
    window.addEventListener('storage', syncStorage)
    return () => {
      media.removeEventListener('change', followSystem)
      window.removeEventListener('storage', syncStorage)
    }
  }, [])

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within a ThemeProvider')
  return context
}
