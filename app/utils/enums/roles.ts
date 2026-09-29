export const Role = {
  GUEST: 'GUEST',
  USER: 'USER',
  ADMIN: 'ADMIN',
  SUPER_ADMIN: 'SUPER_ADMIN',
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export const RoleMap = {
  [Role.GUEST]: 0,
  [Role.USER]: 1,
  [Role.ADMIN]: 2,
  [Role.SUPER_ADMIN]: 3,
} as const;

export type RoleMap = (typeof RoleMap)[keyof typeof RoleMap];
