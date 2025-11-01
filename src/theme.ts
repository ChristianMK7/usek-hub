// src/theme.ts
import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'
const THEME_KEY = 'usek-theme'

export function getStoredTheme(): Theme {
    const saved = localStorage.getItem(THEME_KEY) as Theme | null
    if (saved === 'light' || saved === 'dark') return saved
    // fall back to system
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
    return prefersDark ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
    document.documentElement.setAttribute('data-theme', theme)
}

export function setTheme(theme: Theme) {
    localStorage.setItem(THEME_KEY, theme)
    applyTheme(theme)
}

export function initTheme() {
    applyTheme(getStoredTheme())
}

/** Small React hook for convenient access in pages */
export function useTheme(): [Theme, (t: Theme) => void, () => void] {
    const [theme, setThemeState] = useState<Theme>(getStoredTheme())

    useEffect(() => {
        applyTheme(theme)
        localStorage.setItem(THEME_KEY, theme)
    }, [theme])

    const toggle = () => setThemeState(t => (t === 'light' ? 'dark' : 'light'))
    return [theme, setThemeState, toggle]
}
