import { createContext, useContext } from 'react'

export type Rank = {
  name: string
  min: number
  emoji: string
}

export const ranks: Rank[] = [
  { name: 'Iniciado', min: 0, emoji: '🌱' },
  { name: 'Guardião', min: 300, emoji: '🛡️' },
  { name: 'Embaixador Cyber', min: 800, emoji: '⭐' },
]

export function rankForXp(xp: number): { current: Rank; next: Rank | null; progress: number } {
  let current = ranks[0]
  for (const r of ranks) {
    if (xp >= r.min) current = r
  }
  const idx = ranks.indexOf(current)
  const next = ranks[idx + 1] ?? null
  const progress = next
    ? Math.min(100, Math.round(((xp - current.min) / (next.min - current.min)) * 100))
    : 100
  return { current, next, progress }
}

export type GameState = {
  name: string
  province: string
  xp: number
  completedLessons: string[]
  phishingCorrect: number
  phishingTotal: number
  reportedScams: number
  onboarded: boolean
}

export const STORAGE_KEY = 'kanda-cyber-state-v1'

export const defaultState: GameState = {
  name: '',
  province: 'Luanda',
  xp: 0,
  completedLessons: [],
  phishingCorrect: 0,
  phishingTotal: 0,
  reportedScams: 0,
  onboarded: false,
}

export function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    return { ...defaultState, ...JSON.parse(raw) }
  } catch {
    return defaultState
  }
}

export type GameContextValue = GameState & {
  current: Rank
  next: Rank | null
  progress: number
  setProfile: (name: string, province: string) => void
  addXp: (amount: number) => void
  completeLesson: (lessonId: string, xp: number) => void
  recordPhishing: (correct: boolean) => void
  reportScam: () => void
  reset: () => void
}

export const GameContext = createContext<GameContextValue | null>(null)

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within GameProvider')
  return ctx
}
