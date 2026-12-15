from typing import Final

from django.db.models import (
    PROTECT,
    Q,
    SET_NULL,
    CheckConstraint,
    ForeignKey,
    JSONField,
    Model,
    CharField,
)

from .mail_list import MailList
from .mail_address import MailAddress


class Email(Model):
    title = CharField(max_length=60)
    props = JSONField(default=dict, blank=True)

    address_list = ForeignKey(MailList, blank=True, null=True, on_delete=SET_NULL)
    to_address = ForeignKey(
        MailAddress,
        blank=True,
        null=True,
        on_delete=SET_NULL,
        related_name="emails_received",
    )
    from_address = ForeignKey(
        MailAddress, on_delete=PROTECT, related_name="emails_sent"
    )

    build_template = ForeignKey(
        "Template",
        on_delete=SET_NULL,
        blank=True,
        null=True,
        related_name="emails",
    )

    class Meta:
        constraints: Final = [
            CheckConstraint(
                condition=Q(address_list__isnull=False) | Q(to_address__isnull=False),
                name="%(class)s_address_list_or_to_address",
                violation_error_message="Fill in at least one of address_list and to_address.",
            ),
        ]

    def __str__(self):
        return f"{self.title}"
