import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Theme = 'modern' | 'retro' | 'newspaper'

type ThemeContextValue = {
  theme: Theme
  setTheme: (theme: Theme) => void
  cycleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)
const themes: Theme[] = ['modern', 'retro', 'newspaper']

function isTheme(value: string | null): value is Theme {
  return value === 'modern' || value === 'retro' || value === 'newspaper'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('portfolio-theme')
    return isTheme(savedTheme) ? savedTheme : 'modern'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const setTheme = (nextTheme: Theme) => setThemeState(nextTheme)
  const cycleTheme = () => {
    setThemeState((currentTheme) => themes[(themes.indexOf(currentTheme) + 1) % themes.length])
  }

  const value = useMemo(() => ({ theme, setTheme, cycleTheme }), [theme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
