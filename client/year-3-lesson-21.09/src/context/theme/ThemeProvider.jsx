import { useState, useEffect } from 'react'
import { ThemeContext } from './ThemeContext'

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
   
    return localStorage.getItem('theme') || 'light'
  })

  useEffect(() => {
   
    document.body.className = theme
    
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => {
      if (prev === 'light') return 'blue'
      if (prev === 'blue') return 'dark'
      return 'light'
    })
  }

  const setThemeDirectly = (newTheme) => {
    if (['light', 'blue', 'dark'].includes(newTheme)) {
      setTheme(newTheme)
    }
  }

  const value = {
    theme,
    toggleTheme,
    setThemeDirectly
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}
