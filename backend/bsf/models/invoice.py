from typing import Final

from django.db.models import (
    CASCADE,
    BooleanField,
    CharField,
    ForeignKey,
    Model,
    UniqueConstraint,
)

from .period import Period
from .gang import Gang


class Invoice(Model):
    name = CharField(max_length=100, blank=True)

    gang = ForeignKey(Gang, on_delete=CASCADE)
    period = ForeignKey(Period, on_delete=CASCADE)

    sent = BooleanField(default=False)

    class Meta:
        constraints: Final = [
            UniqueConstraint(
                fields=["gang", "period"], name="single_invoice_per_bar_each_period"
            ),
        ]

    def __str__(self):
        return f"Invoice to {self.bar}\nIn period: {self.period}"
