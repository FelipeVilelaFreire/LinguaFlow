from django.conf import settings
from django.db import models
from django.utils import timezone


class NotificationCategory(models.TextChoices):
    GENERAL = "general", "General"
    WORK = "work", "Work"
    ADMIN = "admin", "Admin"


TYPE_CATEGORY_MAP = {
    "welcome": NotificationCategory.GENERAL,
    "system": NotificationCategory.GENERAL,
    "profile_updated": NotificationCategory.GENERAL,
    "invite": NotificationCategory.WORK,
    "invite_accepted": NotificationCategory.WORK,
    "invite_rejected": NotificationCategory.WORK,
    "content_created": NotificationCategory.WORK,
    "payment_reminder": NotificationCategory.WORK,
    "assignment_received": NotificationCategory.WORK,
}


class Notification(models.Model):
    class NotificationType(models.TextChoices):
        INVITE = "invite", "Invite"
        INVITE_ACCEPTED = "invite_accepted", "Invite accepted"
        INVITE_REJECTED = "invite_rejected", "Invite rejected"
        CONTENT_CREATED = "content_created", "Content created"
        PAYMENT_REMINDER = "payment_reminder", "Payment reminder"
        ASSIGNMENT_RECEIVED = "assignment_received", "Assignment received"
        PROFILE_UPDATED = "profile_updated", "Profile updated"
        WELCOME = "welcome", "Welcome"
        SYSTEM = "system", "System"

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="notifications")
    type = models.CharField(max_length=40, choices=NotificationType.choices, db_index=True)
    category = models.CharField(max_length=24, choices=NotificationCategory.choices, db_index=True)
    title = models.CharField(max_length=120)
    message = models.TextField()
    read = models.BooleanField(default=False, db_index=True)
    action_required = models.BooleanField(default=False)
    related_entity_id = models.PositiveBigIntegerField(null=True, blank=True)
    extra_data = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    read_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["user", "-created_at"]),
            models.Index(fields=["user", "read", "-created_at"]),
            models.Index(fields=["user", "category", "read", "-created_at"]),
        ]

    def mark_as_read(self):
        if self.read:
            return
        self.read = True
        self.read_at = timezone.now()
        self.save(update_fields=["read", "read_at"])


class DeviceToken(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="device_tokens")
    token = models.TextField(unique=True)
    platform = models.CharField(max_length=24, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    last_used_at = models.DateTimeField(null=True, blank=True)
    last_error = models.CharField(max_length=64, null=True, blank=True)
    last_error_at = models.DateTimeField(null=True, blank=True)

    @classmethod
    def register(cls, *, user, token: str, platform: str = ""):
        return cls.objects.update_or_create(
            token=token,
            defaults={
                "user": user,
                "platform": platform,
                "last_error": None,
                "last_error_at": None,
            },
        )[0]
