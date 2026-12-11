export interface AdminPermissionGate {
  allowed: boolean;
  disabledReason?: string;
}

export function useAdminPermissionGate(allowed: boolean, disabledReason?: string): AdminPermissionGate {
  return { allowed, disabledReason };
}
