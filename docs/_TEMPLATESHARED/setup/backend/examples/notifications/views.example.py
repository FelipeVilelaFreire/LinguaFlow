from django.db.models import Count
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import DeviceToken, Notification
from .serializers import DeviceTokenSerializer, MarkReadSerializer, NotificationSerializer
from .services import mark_notifications_read


class NotificationViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = NotificationSerializer

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user).order_by("-created_at")

    @action(detail=True, methods=["post"], url_path="mark-read")
    def mark_read(self, request, pk=None):
        self.get_object().mark_as_read()
        return Response({"status": "ok"})

    @action(detail=False, methods=["post"], url_path="mark-all-read")
    def mark_all_read(self, request):
        serializer = MarkReadSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        count = mark_notifications_read(
            user=request.user,
            notification_ids=serializer.validated_data.get("notification_ids"),
        )
        return Response({"status": "ok", "marked_count": count})

    @action(detail=False, methods=["get"], url_path="unread-count")
    def unread_count(self, request):
        rows = self.get_queryset().filter(read=False).values("category").annotate(count=Count("id"))
        counts = {row["category"]: row["count"] for row in rows}
        return Response({
            "total": sum(counts.values()),
            "general": counts.get("general", 0),
            "work": counts.get("work", 0),
            "admin": counts.get("admin", 0),
        })


class DeviceTokenViewSet(viewsets.ViewSet):
    permission_classes = [IsAuthenticated]

    def create(self, request):
        serializer = DeviceTokenSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        DeviceToken.register(
            user=request.user,
            token=serializer.validated_data["token"],
            platform=serializer.validated_data.get("platform", ""),
        )
        return Response({"status": "registered"}, status=status.HTTP_200_OK)

    @action(detail=False, methods=["delete"], url_path="remove")
    def remove(self, request):
        token = str(request.data.get("token", "")).strip()
        if token:
            DeviceToken.objects.filter(user=request.user, token=token).delete()
        return Response({"status": "removed"})
