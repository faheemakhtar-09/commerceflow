import type { ReactNode } from 'react'
import { NavLink } from 'react-router'

interface SiteLinkProps {
  /** A page on this site, such as /sale, or a full link to another site. */
  url: string
  children: ReactNode
}

/** A link set by an admin. It gets the "active" class on its own page. */
export const SiteLink = ({ url, children }: SiteLinkProps) =>
  url.startsWith('/') ? (
    <NavLink to={url}>{children}</NavLink>
  ) : (
    <a href={url}>{children}</a>
  )
