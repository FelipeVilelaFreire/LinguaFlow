from rest_framework.permissions import BasePermission, SAFE_METHODS


class EntityPermission(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return bool(request.user and request.user.is_authenticated)
        if view.action == 'create':
            return request.user.has_perm('entity.add_entity')
        return bool(request.user and request.user.is_authenticated)

    def has_object_permission(self, request, view, obj):
        if request.user.is_staff:
            return True
        if request.method in SAFE_METHODS:
            return obj.owner_id == request.user.id
        if view.action in {'update', 'partial_update'}:
            return obj.owner_id == request.user.id and request.user.has_perm('entity.change_entity')
        if view.action == 'destroy':
            return obj.owner_id == request.user.id and request.user.has_perm('entity.delete_entity')
        return obj.owner_id == request.user.id

