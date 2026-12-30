import axios from 'axios'
import { ApiError, toApiError } from './errors'

// The access token is kept only in memory, where other scripts cannot find it
// in storage. After a page refresh, the refresh token cookie gives a new one.
let accessToken: string | null = null

// The cookie cannot be read here, so this remembers that there should be one.
// It saves visitors who never logged in a failing request on every visit.
const STORAGE_KEY = 'logged-in'

export const getAccessToken = () => accessToken

export const mayHaveSession = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null
  } catch {
    return true
  }
}

export const saveAccessToken = (token: string) => {
  accessToken = token
  try {
    localStorage.setItem(STORAGE_KEY, 'true')
  } catch {
    // Storage is blocked. mayHaveSession then always returns true.
  }
}

export const forgetSession = () => {
  accessToken = null
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage is blocked, so there is nothing to remove.
  }
}

const requestNewToken = async (): Promise<string> => {
  try {
    const res = await axios.post<{ data: { accessToken: string } }>(
      `${import.meta.env.VITE_API_URL}/auth/refresh-token`,
      undefined,
      { withCredentials: true, timeout: 15_000 },
    )
    saveAccessToken(res.data.data.accessToken)
    return res.data.data.accessToken
  } catch (error) {
    const apiError = toApiError(error)
    if (apiError instanceof ApiError && apiError.status === 401) forgetSession()
    throw apiError
  }
}

let refreshing: Promise<string> | null = null

// Each refresh token works once, and using it twice ends the session. So this
// tab sends one request at a time, and the lock makes other tabs wait.
export const refreshAccessToken = (): Promise<string> => {
  refreshing ??= (
    navigator.locks
      ? navigator.locks.request('refresh-token', requestNewToken)
      : requestNewToken()
  ).finally(() => {
    refreshing = null
  })
  return refreshing
}
