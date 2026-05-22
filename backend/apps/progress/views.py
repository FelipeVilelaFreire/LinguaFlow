from django.core.exceptions import ObjectDoesNotExist
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Favorite, UserProgress
from .selectors import favorites_for_user, progress_for_user
from .serializers import FavoriteSerializer, ProgressSerializer
from .services import favorite_phrase, mark_phrase_progress


class FavoriteViewSet(mixins.ListModelMixin, mixins.CreateModelMixin, mixins.DestroyModelMixin, viewsets.GenericViewSet):
    serializer_class = FavoriteSerializer

    def get_queryset(self):
        return favorites_for_user(self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user if self.request.user.is_authenticated else None)

    def create(self, request, *args, **kwargs):
        phrase_id = request.data.get("phrase_id")
        if not phrase_id:
            return Response({"detail": "phrase_id is required."}, status=status.HTTP_400_BAD_REQUEST)
        try:
            favorite, created = favorite_phrase(request.user, phrase_id)
        except ObjectDoesNotExist:
            return Response({"detail": "Phrase not found."}, status=status.HTTP_404_NOT_FOUND)

        serializer = self.get_serializer(favorite)
        return Response(serializer.data, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)

    @action(detail=False, methods=["post"])
    def mark(self, request):
        phrase_id = request.data.get("phrase_id")
        is_correct = bool(request.data.get("correct"))
        answer = str(request.data.get("answer", ""))[:255]
        if not phrase_id:
            return Response({"detail": "phrase_id is required."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            progress = mark_phrase_progress(
                request.user,
                phrase_id=phrase_id,
                is_correct=is_correct,
                answer=answer,
            )
        except ObjectDoesNotExist:
            return Response({"detail": "Phrase not found."}, status=status.HTTP_404_NOT_FOUND)
        return Response(self.get_serializer(progress).data)


class ProgressViewSet(mixins.ListModelMixin, mixins.CreateModelMixin, mixins.UpdateModelMixin, viewsets.GenericViewSet):
    serializer_class = ProgressSerializer

    def get_queryset(self):
        return progress_for_user(self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user if self.request.user.is_authenticated else None)
