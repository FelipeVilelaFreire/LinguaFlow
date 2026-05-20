import { useCallback, useEffect, useMemo, useState } from 'react';

export interface NotificationCountService {
  unreadCount(): Promise<{ total: number }>;
}

export function useNotificationBell({
  enabled,
  service,
  pollInterval = 30_000,
}: {
  enabled: boolean;
  service: NotificationCountService;
  pollInterval?: number;
}) {
  const [unreadCount, setUnreadCount] = useState(0);

  const refresh = useCallback(async () => {
    if (!enabled) return;
    const response = await service.unreadCount();
    setUnreadCount(response.total);
  }, [enabled, service]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!enabled) return undefined;
    const timer = setInterval(refresh, pollInterval);
    return () => clearInterval(timer);
  }, [enabled, pollInterval, refresh]);

  return useMemo(() => ({
    unreadCount,
    hasUnread: unreadCount > 0,
    badgeLabel: unreadCount > 99 ? '99+' : unreadCount > 0 ? String(unreadCount) : '',
    refresh,
  }), [refresh, unreadCount]);
}
