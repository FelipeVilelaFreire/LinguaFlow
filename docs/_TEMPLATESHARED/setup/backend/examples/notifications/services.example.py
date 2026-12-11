from .models import Notification, TYPE_CATEGORY_MAP


def create_notification(
    *,
    user,
    notification_type: str,
    title: str,
    message: str,
    action_required: bool = False,
    related_entity_id: int | None = None,
    extra_data: dict | None = None,
    category: str | None = None,
) -> Notification:
    notification = Notification.objects.create(
        user=user,
        type=notification_type,
        category=category or TYPE_CATEGORY_MAP.get(notification_type, "general"),
        title=title,
        message=message,
        action_required=action_required,
        related_entity_id=related_entity_id,
        extra_data=extra_data or {},
    )
    queue_push_for_notification(notification.id)
    return notification


def queue_push_for_notification(notification_id: int) -> None:
    # Replace with Celery/RQ/background task when available. Do not block the
    # domain request on Firebase/APNS/network delivery.
    return None


def mark_notifications_read(*, user, notification_ids: list[int] | None = None) -> int:
    from django.utils import timezone

    queryset = Notification.objects.filter(user=user, read=False)
    if notification_ids:
        queryset = queryset.filter(id__in=notification_ids)
    return queryset.update(read=True, read_at=timezone.now())
