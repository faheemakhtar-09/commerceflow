import { useEffect, useState } from 'react'

/** Like useState, but the value is kept in this browser between visits. */
export const useSavedState = <T>(
  key: string,
  initial: T,
  isValid: (value: unknown) => value is T,
) => {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
      return isValid(saved) ? saved : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be full or blocked. The value still works for this visit.
    }
  }, [key, value])

  return [value, setValue] as const
}
