import type { PermissionKey, Session } from './authTypes.example';

export const hasPermission = (session: Session | null, permission: PermissionKey) =>
  Boolean(session?.permissions.has(permission));

export const canEnterEntityDetail = (session: Session | null) =>
  hasPermission(session, 'entity.view');

export const canCreateEntity = (session: Session | null) =>
  hasPermission(session, 'entity.create');

export const canAccessAdmin = (session: Session | null) =>
  hasPermission(session, 'admin.access');

