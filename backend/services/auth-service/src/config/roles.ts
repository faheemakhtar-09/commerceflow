// The application depends on these roles, so they cannot be renamed or deleted.
export const SYSTEM_ROLES = ["CUSTOMER", "VENDOR", "ADMIN"] as const;
export type SystemRole = (typeof SYSTEM_ROLES)[number];

export const isSystemRole = (name: string): boolean =>
  SYSTEM_ROLES.some((role) => role === name);
