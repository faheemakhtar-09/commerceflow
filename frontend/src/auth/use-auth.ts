import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getMe, logout, type Session, type User } from '../api/auth'
import { ApiError } from '../api/errors'
import {
  forgetSession,
  getAccessToken,
  mayHaveSession,
  refreshAccessToken,
  saveAccessToken,
} from '../api/session'

const USER_KEY = ['current-user']

const loadUser = async (): Promise<User | null> => {
  if (!mayHaveSession()) return null
  try {
    if (!getAccessToken()) await refreshAccessToken()
    return await getMe()
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null
    throw error
  }
}

/** The logged-in user, or null for a visitor. */
export const useCurrentUser = () => {
  const { data, isPending } = useQuery({
    queryKey: USER_KEY,
    queryFn: loadUser,
  })
  return { user: data ?? null, isPending }
}

export const useAuthActions = () => {
  const queryClient = useQueryClient()

  const setUser = async (user: User | null) => {
    // A request that is still loading must not overwrite the new user.
    await queryClient.cancelQueries({ queryKey: USER_KEY })
    queryClient.setQueryData(USER_KEY, user)
  }

  return {
    setUser,
    startSession: async ({ user, accessToken }: Session) => {
      saveAccessToken(accessToken)
      await setUser(user)
    },
  }
}

export const useLogout = () => {
  const queryClient = useQueryClient()
  const { setUser } = useAuthActions()

  return useMutation({
    mutationFn: logout,
    meta: { success: 'loggedOut' },
    // Only on success: otherwise the cookie would still be valid.
    onSuccess: async () => {
      forgetSession()
      // The next person on this device must not see this user's data.
      queryClient.removeQueries({ queryKey: ['admin'] })
      queryClient.removeQueries({ queryKey: ['vendor'] })
      await setUser(null)
    },
  })
}
