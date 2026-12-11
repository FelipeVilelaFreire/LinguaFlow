from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand

from apps.entity.models import Entity
from apps.entity.services import build_unique_slug


class Command(BaseCommand):
    help = 'Seed local demo entities.'

    def handle(self, *args, **options):
        User = get_user_model()
        owner, _ = User.objects.get_or_create(
            username='demo-user',
            defaults={'email': 'demo@localhost.test'},
        )

        rows = [
            {'display_name': 'Demo Active Entity', 'status': Entity.Status.ACTIVE},
            {'display_name': 'Demo Draft Entity', 'status': Entity.Status.DRAFT},
        ]
        for row in rows:
            Entity.objects.get_or_create(
                display_name=row['display_name'],
                owner=owner,
                defaults={
                    'slug': build_unique_slug(row['display_name']),
                    'summary': 'Seeded local demo record.',
                    'status': row['status'],
                },
            )

        self.stdout.write(self.style.SUCCESS('Seeded demo entities'))

