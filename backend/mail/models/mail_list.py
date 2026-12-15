from django.db.models import (
    PROTECT,
    CharField,
    ForeignKey,
    ManyToManyField,
    Model,
)

from .mail_address import MailAddress


class MailList(Model):
    """A mailing list of multiple mail addresses that can be used as a to address"""

    title = CharField(max_length=100, unique=True)

    single = ForeignKey(
        MailAddress,
        verbose_name="single address",
        on_delete=PROTECT,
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
