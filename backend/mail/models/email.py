from typing import Final

from django.db.models import (
    SET_NULL,
    CharField,
    CheckConstraint,
    DateTimeField,
    ForeignKey,
    JSONField,
    Model,
    Q,
)
from django.utils import timezone

from .mail_address import MailAddress
from .mail_list import MailList


class Email(Model):
    """
    An email created from a template, sent to a mail list or a single address.
    Fields:
        - title
        - props
        - sent at
        - sent
        - address list
        - to address
        - from address
        - build template
    """

    title = CharField(max_length=100)
    props = JSONField(default=dict, blank=True)

    sent_at = DateTimeField(null=True, blank=True, editable=False)

    @property
    def sent(self) -> bool:
        return self.sent_at is not None

    address_list = ForeignKey(
        MailList,
        verbose_name="mail list",
        blank=True,
        null=True,
        on_delete=SET_NULL,
    )
    to_address = ForeignKey(
        MailAddress,
        blank=True,
        null=True,
        on_delete=SET_NULL,
        related_name="emails_received",
    )
    from_address = ForeignKey(
        MailAddress,
        blank=True,
        null=True,
        on_delete=SET_NULL,
        related_name="emails_sent",
    )

    build_template = ForeignKey(
        "Template",
        verbose_name="template",
        on_delete=SET_NULL,
        blank=True,
        null=True,
        related_name="emails",
    )

    class Meta:
        constraints: Final = [
            CheckConstraint(
                condition=Q(sent_at__isnull=False)
                | Q(address_list__isnull=False)
                | Q(to_address__isnull=False),
                name="%(class)s_unsent_needs_recipient",
                violation_error_message="An unsent email needs a mail list or to address.",
            ),
        ]

    def __str__(self):
        return f"{self.title}"

    def mark_sent(self):
        self.sent_at = timezone.now()
        self.save(update_fields=["sent_at"])
