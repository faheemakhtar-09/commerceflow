import { Navigate } from 'react-router'
import { useCurrentUser } from '../../auth/use-auth'
import { ApplicationForm } from '../../seller/ApplicationForm'
import { SampleNotice } from '../../seller/SampleNotice'
import { useVendor } from '../../seller/use-vendor'
import { MessagePage } from '../MessagePage'

/** The form to become a seller, or to correct a rejected application. */
export const ApplyPage = () => {
  const { user } = useCurrentUser()
  const { vendor, isAdmin, isPending } = useVendor()

  if (isAdmin) return <MessagePage message="noAccess" />
  if (!user || isPending) return null
  if (vendor && vendor.status !== 'REJECTED') {
    return <Navigate to="/sell/status" replace />
  }

  return (
    <>
      <SampleNotice />
      <ApplicationForm user={user} vendor={vendor} />
    </>
  )
}
