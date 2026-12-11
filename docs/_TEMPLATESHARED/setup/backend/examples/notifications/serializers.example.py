from rest_framework import serializers

from .models import DeviceToken, Notification


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = [
            "id",
            "type",
            "category",
            "title",
            "message",
            "read",
            "action_required",
            "created_at",
            "read_at",
            "related_entity_id",
            "extra_data",
        ]
        read_only_fields = fields


class MarkReadSerializer(serializers.Serializer):
    notification_ids = serializers.ListField(
        child=serializers.IntegerField(min_value=1),
        required=False,
    )


class DeviceTokenSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeviceToken
        fields = ["id", "token", "platform", "created_at", "updated_at", "last_used_at", "last_error"]
        read_only_fields = ["id", "created_at", "updated_at", "last_used_at", "last_error"]
