#!/bin/sh
set -e
uv run python manage.py migrate --noinput
uv run python manage.py ensure_superuser
exec "$@"
