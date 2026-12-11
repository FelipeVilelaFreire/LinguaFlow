from django.db import transaction
from django.utils.text import slugify
from rest_framework.exceptions import PermissionDenied

from .models import Entity


def ensure_can_write_entity(user, entity: Entity | None = None):
    if user.is_staff:
        return
    if entity and entity.owner_id != user.id:
        raise PermissionDenied('entity_not_owned')


def build_unique_slug(name: str) -> str:
    base = slugify(name)[:48] or 'entity'
    slug = base
    counter = 2
    while Entity.objects.filter(slug=slug).exists():
        slug = f'{base}-{counter}'
        counter += 1
    return slug


@transaction.atomic
def create_entity(*, user, data):
    ensure_can_write_entity(user)
    return Entity.objects.create(
        owner=user,
        slug=build_unique_slug(data['display_name']),
        **data,
    )


@transaction.atomic
def update_entity(*, user, entity, data):
    ensure_can_write_entity(user, entity)
    for field, value in data.items():
        setattr(entity, field, value)
    entity.save()
    return entity

