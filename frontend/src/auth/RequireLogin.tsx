import { Navigate, Outlet, useLocation } from 'react-router'
import { MessagePage } from '../pages/MessagePage'
import { useCurrentUser } from './use-auth'

/**
 * Sends visitors to the login page, then back to the page they wanted.
 * With a role, other users see a "no access" message. This only decides what
 * to show: the services check the role again on every request.
 */
export const RequireLogin = ({ role }: { role?: string }) => {
  const { user, isPending } = useCurrentUser()
  const { pathname, search } = useLocation()

  if (isPending) return null
  if (!user) {
    return <Navigate to="/login" replace state={{ from: pathname + search }} />
  }
  if (role && user.role !== role) return <MessagePage message="noAccess" />
  return <Outlet />
}
