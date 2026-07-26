// settingsStore.ts — Persistent user settings via localStorage

import React, { createContext, useContext, useEffect, useReducer } from 'react'

// ── Types ──────────────────────────────────────────────────────────────────

export interface Settings {
  theme: 'dark' | 'light'
  fontSize: number            // 12–20px
  tutorialProgress: Record<string, number>   // tutorialId -> last completed step index
}

type SettingsAction =
  | { type: 'TOGGLE_THEME' }
  | { type: 'SET_FONT_SIZE'; size: number }
  | { type: 'SET_TUTORIAL_PROGRESS'; id: string; step: number }
  | { type: 'LOAD'; settings: Settings }

const STORAGE_KEY = 'pymobile-ide-settings'
const DEFAULT_FONT_SIZE = 14

// ── Persistence ────────────────────────────────────────────────────────────

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return { theme: 'dark', fontSize: DEFAULT_FONT_SIZE, tutorialProgress: {} }
}

function saveSettings(s: Settings) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)) } catch {}
}

// ── Reducer ────────────────────────────────────────────────────────────────

function reducer(state: Settings, action: SettingsAction): Settings {
  switch (action.type) {
    case 'LOAD':
      return action.settings

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' }

    case 'SET_FONT_SIZE':
      return { ...state, fontSize: Math.min(20, Math.max(11, action.size)) }

    case 'SET_TUTORIAL_PROGRESS':
      return {
        ...state,
        tutorialProgress: { ...state.tutorialProgress, [action.id]: action.step },
      }

    default:
      return state
  }
}

// ── Context ────────────────────────────────────────────────────────────────

export interface SettingsContextValue {
  theme: 'dark' | 'light'
  fontSize: number
  tutorialProgress: Record<string, number>
  toggleTheme: () => void
  setFontSize: (size: number) => void
  setTutorialProgress: (id: string, step: number) => void
}

export const SettingsContext = createContext<SettingsContextValue | null>(null)

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadSettings)

  // Apply theme to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme)
    // Update meta theme-color
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#7c3aed' : '#7c3aed')
  }, [state.theme])

  // Apply font size CSS variable
  useEffect(() => {
    document.documentElement.style.setProperty('--editor-font-size', `${state.fontSize}px`)
  }, [state.fontSize])

  // Persist on change
  useEffect(() => { saveSettings(state) }, [state])

  const value: SettingsContextValue = {
    theme: state.theme,
    fontSize: state.fontSize,
    tutorialProgress: state.tutorialProgress,
    toggleTheme: () => dispatch({ type: 'TOGGLE_THEME' }),
    setFontSize: (size) => dispatch({ type: 'SET_FONT_SIZE', size }),
    setTutorialProgress: (id, step) => dispatch({ type: 'SET_TUTORIAL_PROGRESS', id, step }),
  }

  return React.createElement(SettingsContext.Provider, { value }, children)
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider')
  return ctx
}
