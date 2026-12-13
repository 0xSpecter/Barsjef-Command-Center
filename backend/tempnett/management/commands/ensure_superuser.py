from os import environ

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Create or update the superuser from DJANGO_SUPERUSER_* env vars"

    def handle(self, *args, **options):
        username = environ["DJANGO_SUPERUSER_USERNAME"]
        user, created = get_user_model().objects.get_or_create(username=username)
        user.email = environ.get("DJANGO_SUPERUSER_EMAIL", "")
        user.set_password(environ["DJANGO_SUPERUSER_PASSWORD"])
        user.is_staff = True
        user.is_superuser = True
        user.save()
        self.stdout.write(f"Superuser {username} {'created' if created else 'updated'}")
