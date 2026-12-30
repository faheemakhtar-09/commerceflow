import axios from 'axios'

export class ApiError extends Error {
  readonly code: string
  /** Undefined when the server could not be reached. */
  readonly status: number | undefined
  /** Extra details, such as the seconds to wait. */
  readonly data: Record<string, unknown>

  constructor(
    message: string,
    code: string,
    status?: number,
    data: Record<string, unknown> = {},
  ) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
    this.data = data
  }
}

/** Turns a failed request into an ApiError. Other errors are left as they are. */
export const toApiError = (error: unknown): unknown => {
  if (!axios.isAxiosError(error) || axios.isCancel(error)) return error

  const { data, status } = error.response ?? {}
  if (typeof data?.message === 'string') {
    // "Validation failed" alone does not say what to change.
    const issue = data.code === 'VALIDATION_ERROR' ? data.errors?.[0] : undefined
    return new ApiError(
      issue ? `${issue.field}: ${issue.message}` : data.message,
      data.code ?? 'UNKNOWN_ERROR',
      status,
      data.data,
    )
  }
  return new ApiError(
    'Could not reach the server. Please try again',
    'NETWORK_ERROR',
    status,
  )
}
