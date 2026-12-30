import { useQuery } from '@tanstack/react-query'
import { getMyVendor } from '../api/vendors'
import { useCurrentUser } from '../auth/use-auth'

export const vendorKey = (userId: string | undefined) => ['vendor', userId]

/** The logged-in user's shop. Admins cannot have one. */
export const useVendor = () => {
  const { user, isPending: userPending } = useCurrentUser()
  const isAdmin = user?.role === 'ADMIN'
  const enabled = user !== null && !isAdmin

  const { data, isPending } = useQuery({
    queryKey: vendorKey(user?.id),
    queryFn: () => getMyVendor(user!.id),
    enabled,
  })

  return {
    vendor: data ?? null,
    isAdmin,
    isPending: userPending || (enabled && isPending),
  }
}
