from django.db.models import (
    CASCADE,
    CharField,
    ForeignKey,
    IntegerField,
    Model,
)
from .ledger import Ledger


class Claim(Model):
    ledger = ForeignKey(Ledger, on_delete=CASCADE)

    value = IntegerField()
    comment = CharField(max_length=500, blank=True)

    def __str__(self):
        text = f"Claim of: {self.value} by {self.ledger.owner}"
        return f"{text}\n\nComment: {self.comment}" if self.comment else text
