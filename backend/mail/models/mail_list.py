from django.db.models import (
    SET_NULL,
    CharField,
    ForeignKey,
    ManyToManyField,
    Model,
)

from .mail_address import MailAddress


class MailList(Model):
    title = CharField(max_length=100, unique=True)

    single = ForeignKey(
        MailAddress,
        on_delete=SET_NULL,
        blank=True,
        null=True,
        related_name="single_lists",
    )
    mail_addresses = ManyToManyField(
        MailAddress,
        blank=True,
        related_name="mail_lists",
    )

    def __str__(self):
        return f"{self.title}"
