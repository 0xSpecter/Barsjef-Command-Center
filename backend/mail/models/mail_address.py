from django.db.models import (
    BooleanField,
    EmailField,
    Model,
)


class MailAddress(Model):
    address = EmailField(unique=True)

    external = BooleanField(default=False)
    controlled = BooleanField(default=False)

    def __str__(self):
        return f"{self.address}"
