from typing import Final

from django.db.models import (
    CASCADE,
    BooleanField,
    CharField,
    ForeignKey,
    Model,
    UniqueConstraint,
)

from .gang import Gang
from .period import Period


class Invoice(Model):
    """An invoice to a gang for a single period"""

    name = CharField(max_length=100, blank=True)

    gang = ForeignKey(Gang, on_delete=CASCADE)
    period = ForeignKey(Period, on_delete=CASCADE)

    sent = BooleanField(default=False)

    class Meta:
        constraints: Final = [
            UniqueConstraint(
                fields=["gang", "period"], name="invoice_unique_gang_period"
            ),
        ]

    def __str__(self):
        return f"Invoice to {self.gang}\nIn period: {self.period}"
