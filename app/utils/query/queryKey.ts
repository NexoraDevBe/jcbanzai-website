export const QueryKey = {
  MEMBERS: 'members',
  PLANNINGS: 'plannings',
  TRAINERS: 'trainers',
  USERS: 'users',
  AUTH_USER: 'auth-user',
  ROLE: 'role',
  TECHNIQUES: 'techniques',
} as const;

export type QueryKeyType = (typeof QueryKey)[keyof typeof QueryKey];
