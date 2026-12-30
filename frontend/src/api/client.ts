import axios from 'axios'
import { toApiError } from './errors'
import { getAccessToken, refreshAccessToken } from './session'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15_000,
  withCredentials: true, // sends the refresh token cookie
})

api.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
})

// Every failed request becomes an ApiError with a message that can be shown.
api.interceptors.response.use(undefined, async (error: unknown) => {
  // An access token lasts 15 minutes. Get a new one and try once more.
  if (
    axios.isAxiosError(error) &&
    error.response?.status === 401 &&
    error.config?.headers.has('Authorization')
  ) {
    const token = await refreshAccessToken()
    error.config.headers.set('Authorization', `Bearer ${token}`)
    try {
      // Plain axios skips this handler, so a second 401 cannot start a loop.
      return await axios.request(error.config)
    } catch (retryError) {
      throw toApiError(retryError)
    }
  }
  throw toApiError(error)
})
