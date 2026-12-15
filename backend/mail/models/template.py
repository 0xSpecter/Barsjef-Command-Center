from typing import Final

from django.db.models import (
    SET_NULL,
    CharField,
    CheckConstraint,
    ForeignKey,
    JSONField,
    Model,
    Q,
)

from .mail_address import MailAddress
from .mail_list import MailList


class Template(Model):
    """A reusable email template"""

    title = CharField(max_length=100, unique=True)
    props = JSONField(default=dict, blank=True)

    default_to_list = ForeignKey(
        MailList,
        verbose_name="default mail list",
        blank=True,
        null=True,
        on_delete=SET_NULL,
    )
    default_to_address = ForeignKey(
        MailAddress,
        blank=True,
        null=True,
        related_name="templates_to",
        on_delete=SET_NULL,
    )
    default_from_address = ForeignKey(
        MailAddress,
        blank=True,
        null=True,
        related_name="templates_from",
        on_delete=SET_NULL,
    )

    class Meta:
        constraints: Final = [
            CheckConstraint(
                condition=Q(default_to_list__isnull=True)
                | Q(default_to_address__isnull=True),
                name="%(class)s_at_most_one_default_recipient",
                violation_error_message="Set at most one of default mail list and default to address.",
            ),
        ]

    def __str__(self):
        return f"{self.title}"
