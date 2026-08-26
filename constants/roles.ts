export const ROLES = {
  USER: "User",
  AUTHOR: "Author",
} as const;

export const ROLE_OPTIONS = [
  { label: "User", value: ROLES.USER },
  { label: "Author", value: ROLES.AUTHOR },
] as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
