from rest_framework import status, viewsets
from rest_framework.response import Response

from .models import Entity
from .permissions import EntityPermission
from .selectors import entity_queryset_for_user
from .serializers import EntityCreateUpdateSerializer, EntitySerializer
from .services import create_entity, update_entity


class EntityViewSet(viewsets.ModelViewSet):
    permission_classes = [EntityPermission]
    serializer_class = EntitySerializer

    def get_queryset(self):
        return entity_queryset_for_user(self.request.user)

    def get_serializer_class(self):
        if self.action in {'create', 'update', 'partial_update'}:
            return EntityCreateUpdateSerializer
        return EntitySerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        entity = create_entity(user=request.user, data=serializer.validated_data)
        return Response(EntitySerializer(entity).data, status=status.HTTP_201_CREATED)

    def perform_update(self, serializer):
        self.object = update_entity(
            user=self.request.user,
            entity=self.get_object(),
            data=serializer.validated_data,
        )

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        serializer = self.get_serializer(self.get_object(), data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)
        return Response(EntitySerializer(self.object).data)

