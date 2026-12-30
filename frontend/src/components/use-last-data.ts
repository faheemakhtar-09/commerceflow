import { useEffect, useState } from 'react'

const read = (key: string): unknown => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

/**
 * Returns the loaded data. Until it has loaded, or when the API is down,
 * returns the data from the last visit.
 */
export const useLastData = <T>(
  key: string,
  data: T | undefined,
  isValid: (saved: unknown) => saved is T,
): T | undefined => {
  const [saved] = useState(() => {
    const value = read(key)
    return isValid(value) ? value : undefined
  })

  useEffect(() => {
    if (!data) return
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch {
      // Storage can be full or blocked. The page still works without it.
    }
  }, [key, data])

  return data ?? saved
}
