export type NotificationType =
  | 'invite'
  | 'invite_accepted'
  | 'invite_rejected'
  | 'content_created'
  | 'payment_reminder'
  | 'assignment_received'
  | 'profile_updated'
  | 'welcome'
  | 'system';

export type NotificationCategory = 'general' | 'work' | 'admin';

export interface NotificationDto {
  id: number;
  type: NotificationType;
  category: NotificationCategory;
  title: string;
  message: string;
  read: boolean;
  action_required: boolean;
  created_at: string;
  read_at?: string | null;
  related_entity_id?: number | null;
  extra_data?: Record<string, unknown>;
  avatar_url?: string | null;
}

export interface NotificationListResponseDto {
  count: number;
  next: string | null;
  previous: string | null;
  results: NotificationDto[];
}

export interface NotificationUnreadCountDto {
  total: number;
  general: number;
  work: number;
  admin: number;
}
