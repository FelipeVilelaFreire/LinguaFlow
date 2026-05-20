from .models import Entity


def entity_queryset_for_user(user):
    queryset = Entity.objects.all()
    if user.is_staff:
        return queryset
    return queryset.filter(owner=user)

