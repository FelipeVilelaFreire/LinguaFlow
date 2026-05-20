import type {
  NotificationCategory,
  NotificationListResponseDto,
  NotificationType,
  NotificationUnreadCountDto,
} from './notificationTypes.example';

export interface ApiClient {
  get<T>(url: string): Promise<T>;
  post<T>(url: string, body?: unknown): Promise<T>;
}

export function createNotificationsService(api: ApiClient) {
  return {
    list(params?: {
      type?: NotificationType;
      category?: NotificationCategory;
      read?: boolean;
      actionRequired?: boolean;
      page?: number;
      pageSize?: number;
    }) {
      const query = new URLSearchParams();
      if (params?.type) query.set('type', params.type);
      if (params?.category) query.set('category', params.category);
      if (params?.read !== undefined) query.set('read', String(params.read));
      if (params?.actionRequired !== undefined) {
        query.set('action_required', String(params.actionRequired));
      }
      if (params?.page) query.set('page', String(params.page));
      if (params?.pageSize) query.set('page_size', String(params.pageSize));

      const suffix = query.toString() ? `?${query.toString()}` : '';
      return api.get<NotificationListResponseDto>(`/notifications/${suffix}`);
    },

    markAsRead(id: number) {
      return api.post<void>(`/notifications/${id}/mark-read/`);
    },

    markAllAsRead(notificationIds?: number[]) {
      return api.post<{ status: string; marked_count: number }>(
        '/notifications/mark-all-read/',
        { notification_ids: notificationIds },
      );
    },

    respondToAction(id: number, action: 'accept' | 'reject') {
      return api.post<{ status: string }>(`/notifications/${id}/respond/`, { action });
    },

    unreadCount() {
      return api.get<NotificationUnreadCountDto>('/notifications/unread-count/');
    },
  };
}
