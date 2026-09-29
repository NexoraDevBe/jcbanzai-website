import { RoleMap, type Role } from './enums/roles';

export const isAllowedAccess = (role: Role | undefined, required: Role | undefined) => {
  if (!role || !required) return false;
  return RoleMap[role] >= RoleMap[required];
};
