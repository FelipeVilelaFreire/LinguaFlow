import pytest
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient

from apps.entity.models import Entity


@pytest.mark.django_db
def test_owner_can_list_own_entities():
    User = get_user_model()
    user = User.objects.create_user(username='owner', password='Password123')
    other = User.objects.create_user(username='other', password='Password123')
    Entity.objects.create(owner=user, slug='own', display_name='Own')
    Entity.objects.create(owner=other, slug='other', display_name='Other')

    client = APIClient()
    client.force_authenticate(user=user)
    response = client.get('/api/entities/')

    assert response.status_code == 200
    names = [row['display_name'] for row in response.data['results']]
    assert names == ['Own']


@pytest.mark.django_db
def test_user_cannot_update_other_user_entity():
    User = get_user_model()
    owner = User.objects.create_user(username='owner', password='Password123')
    other = User.objects.create_user(username='other', password='Password123')
    entity = Entity.objects.create(owner=owner, slug='own', display_name='Own')

    client = APIClient()
    client.force_authenticate(user=other)
    response = client.patch(f'/api/entities/{entity.id}/', {'display_name': 'Changed'})

    assert response.status_code in {403, 404}

