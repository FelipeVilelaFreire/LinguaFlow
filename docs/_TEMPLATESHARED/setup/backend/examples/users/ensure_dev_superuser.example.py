import os

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = 'Create or update a local development superuser from environment variables.'

    def handle(self, *args, **options):
        email = os.getenv('DJANGO_SUPERUSER_EMAIL', 'admin@localhost.test')
        username = os.getenv('DJANGO_SUPERUSER_USERNAME', 'admin')
        password = os.getenv('DJANGO_SUPERUSER_PASSWORD')
        reset_password = os.getenv('DJANGO_SUPERUSER_RESET_PASSWORD') == 'true'

        if not password:
            self.stderr.write('DJANGO_SUPERUSER_PASSWORD is required')
            return

        User = get_user_model()
        user, created = User.objects.get_or_create(
            username=username,
            defaults={'email': email, 'is_staff': True, 'is_superuser': True},
        )
        user.email = email
        user.is_staff = True
        user.is_superuser = True
        if created or reset_password:
            user.set_password(password)
        user.save()

        status = 'created' if created else 'updated'
        self.stdout.write(self.style.SUCCESS(f'Dev superuser {status}: {username}'))

