from django.db.models import (
    BooleanField,
    EmailField,
    Model,
)


class MailAddress(Model):
    """A unique email address, can be controlled"""

    address = EmailField(unique=True)

    external = BooleanField(default=False)
    controlled = BooleanField(default=False)

    def __str__(self):
        return f"{self.address}"
