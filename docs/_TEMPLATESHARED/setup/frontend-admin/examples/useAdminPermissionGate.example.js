import { useMemo } from 'react';
import { STRINGS } from '@project/shared-core';
import { buildAdminActionState, hasAdminPermission } from './adminPermissionHelpers.example';

export const useAdminPermissionGate = ({ session, routePermission, actionPermissions }) => {
  const T = STRINGS.admin.permissions;

  return useMemo(() => {
    const canView = hasAdminPermission(session, routePermission);
    const actions = Object.fromEntries(
      Object.entries(actionPermissions ?? {}).map(([key, permission]) => [
        key,
        buildAdminActionState({
          session,
          permission,
          disabledReason: T.actionUnavailable,
        }),
      ])
    );

    return {
      canView,
      actions,
      unauthorizedTitle: T.unauthorizedTitle,
      unauthorizedDescription: T.unauthorizedDescription,
      retryLabel: STRINGS.admin.common.retry,
    };
  }, [actionPermissions, routePermission, session, T]);
};

