// SAMPLE DATA: there is no Vendor Service yet, so an application is only kept
// in this browser. Replace the function bodies with API calls when it exists.
import { ApiError } from './errors'
import type { Pagination } from './pagination'
import { SAMPLE_VENDORS } from './sample-vendors'

export const BUSINESS_TYPES = [
  'INDIVIDUAL',
  'PROPRIETORSHIP',
  'PARTNERSHIP',
  'COMPANY',
] as const

export interface VendorApplication {
  shopName: string
  ownerName: string
  businessType: (typeof BUSINESS_TYPES)[number]
  description: string
  phone: string
  email: string
  address: string
  city: string
  state: string
  pin: string
  gstNumber: string
  panNumber: string
}

export const VENDOR_STATUSES = [
  'PENDING',
  'APPROVED',
  'REJECTED',
  'SUSPENDED',
] as const
export type VendorStatus = (typeof VENDOR_STATUSES)[number]

export interface Vendor extends VendorApplication {
  id: string
  status: VendorStatus
  /** Why the application was rejected. */
  reason: string | null
  createdAt: string
}

const KEY_PREFIX = 'sample-vendor:'

const save = (vendor: Vendor): Vendor => {
  localStorage.setItem(KEY_PREFIX + vendor.id, JSON.stringify(vendor))
  return vendor
}

const read = (id: string): Vendor | null => {
  const saved = localStorage.getItem(KEY_PREFIX + id)
  if (!saved) return SAMPLE_VENDORS.find((vendor) => vendor.id === id) ?? null
  // The first applications were saved without an ID and date.
  return { createdAt: new Date().toISOString(), ...JSON.parse(saved), id }
}

/** The user's own shop, or null if they have not applied. */
export const getMyVendor = async (userId: string): Promise<Vendor | null> =>
  read(userId)

/** Sends a new application, or a rejected one again. */
export const sendApplication = async (
  userId: string,
  application: VendorApplication,
): Promise<Vendor> =>
  save({
    ...application,
    id: userId,
    status: 'PENDING',
    reason: null,
    createdAt: new Date().toISOString(),
  })

/** Only for the sample data: removes the application. */
export const deleteSample = (id: string) =>
  localStorage.removeItem(KEY_PREFIX + id)

// The calls below are for admins only.

const PAGE_SIZE = 20

/** Newest first. */
export const getVendors = async (
  page: number,
  status?: VendorStatus,
): Promise<{ vendors: Vendor[]; pagination: Pagination }> => {
  const savedIds = Object.keys(localStorage)
    .filter((key) => key.startsWith(KEY_PREFIX))
    .map((key) => key.slice(KEY_PREFIX.length))
  const ids = new Set([...SAMPLE_VENDORS.map(({ id }) => id), ...savedIds])
  const found = [...ids]
    .map((id) => read(id)!)
    .filter((vendor) => !status || vendor.status === status)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  return {
    vendors: found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    pagination: {
      page,
      limit: PAGE_SIZE,
      total: found.length,
      totalPages: Math.ceil(found.length / PAGE_SIZE),
    },
  }
}

export const getVendor = async (id: string): Promise<Vendor> => {
  const vendor = read(id)
  if (!vendor) throw new ApiError('Seller not found', 'VENDOR_NOT_FOUND', 404)
  return vendor
}

/** Approves, rejects, or suspends a seller. Only a rejection has a reason. */
export const setVendorStatus = async (
  id: string,
  status: VendorStatus,
  reason: string | null = null,
): Promise<Vendor> => save({ ...(await getVendor(id)), status, reason })
