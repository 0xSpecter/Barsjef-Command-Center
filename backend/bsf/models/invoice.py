from django.db.models import (
    CASCADE,
    BooleanField,
    CharField,
    ForeignKey,
    Model,
)

from .bar import Bar
from .period import Period


class Invoice(Model):
    name = CharField(max_length=100, blank=True)

    bar = ForeignKey(Bar, on_delete=CASCADE)
    period = ForeignKey(Period, on_delete=CASCADE)

    sent = BooleanField(default=False)

    def __str__(self):
        return f"Invoice to {self.bar}\nIn period: {self.period}"
