import type { User } from './auth'
import { api } from './client'
import type { Pagination } from './pagination'

export const USER_STATUSES = ['ACTIVE', 'INACTIVE', 'SUSPENDED'] as const
export type UserStatus = (typeof USER_STATUSES)[number]

export interface UserAccount extends User {
  status: UserStatus
  createdAt: string
}

export const getUsers = async (page: number) => {
  const res = await api.get<{
    data: { users: UserAccount[]; pagination: Pagination }
  }>('/users', { params: { page } })
  return res.data.data
}

export const setUserStatus = async (id: string, status: UserStatus) => {
  await api.patch(`/users/${id}/status`, { status })
}
