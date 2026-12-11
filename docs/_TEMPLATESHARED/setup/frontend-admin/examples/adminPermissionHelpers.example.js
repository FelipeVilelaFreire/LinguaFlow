export const hasAdminPermission = (session, permission) =>
  Boolean(session?.permissions?.includes?.(permission) || session?.permissions?.has?.(permission));

export const buildAdminActionState = ({ session, permission, disabledReason }) => {
  const allowed = hasAdminPermission(session, permission);
  return {
    allowed,
    disabledReason: allowed ? null : disabledReason,
  };
};

