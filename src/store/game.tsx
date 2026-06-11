import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  GameContext,
  defaultState,
  loadState,
  rankForXp,
  STORAGE_KEY,
  type GameContextValue,
  type GameState,
} from './gameStore'

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const setProfile = useCallback((name: string, province: string) => {
    setState((s) => ({ ...s, name, province, onboarded: true }))
  }, [])

  const addXp = useCallback((amount: number) => {
    setState((s) => ({ ...s, xp: s.xp + amount }))
  }, [])

  const completeLesson = useCallback((lessonId: string, xp: number) => {
    setState((s) => {
      if (s.completedLessons.includes(lessonId)) return s
      return {
        ...s,
        completedLessons: [...s.completedLessons, lessonId],
        xp: s.xp + xp,
      }
    })
  }, [])

  const recordPhishing = useCallback((correct: boolean) => {
    setState((s) => ({
      ...s,
      phishingTotal: s.phishingTotal + 1,
      phishingCorrect: s.phishingCorrect + (correct ? 1 : 0),
      xp: s.xp + (correct ? 15 : 0),
    }))
  }, [])

  const reportScam = useCallback(() => {
    setState((s) => ({ ...s, reportedScams: s.reportedScams + 1, xp: s.xp + 20 }))
  }, [])

  const reset = useCallback(() => setState(defaultState), [])

  const value = useMemo<GameContextValue>(() => {
    const { current, next, progress } = rankForXp(state.xp)
    return {
      ...state,
      current,
      next,
      progress,
      setProfile,
      addXp,
      completeLesson,
      recordPhishing,
      reportScam,
      reset,
    }
  }, [state, setProfile, addXp, completeLesson, recordPhishing, reportScam, reset])

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
