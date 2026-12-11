import { STRINGS } from './notificationStrings.example';
import type { NotificationDto } from './notificationTypes.example';

export function resolveNotificationText(notification: NotificationDto) {
  const actor = String(notification.extra_data?.actor_name ?? STRINGS.notifications.entities.user);
  const entity = String(notification.extra_data?.entity_name ?? STRINGS.notifications.entities.entity);

  switch (notification.type) {
    case 'invite':
      return STRINGS.notifications.messages.invite(actor);
    case 'content_created':
      return STRINGS.notifications.messages.contentCreated(entity);
    case 'payment_reminder':
      return STRINGS.notifications.messages.paymentReminder;
    case 'assignment_received':
      return STRINGS.notifications.messages.assignmentReceived(entity);
    case 'profile_updated':
      return STRINGS.notifications.messages.profileUpdated;
    case 'welcome':
      return STRINGS.notifications.messages.welcome;
    default:
      return {
        title: notification.title || STRINGS.notifications.fallback.title,
        message: notification.message || STRINGS.notifications.fallback.message,
      };
  }
}
