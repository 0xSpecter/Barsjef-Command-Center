from typing import Final

from django.db.models import CASCADE, ForeignKey, Model, UniqueConstraint

from .member import Member
from .period import Period


class Ledger(Model):
    """A member's ledger for a given period"""

    owner = ForeignKey(Member, on_delete=CASCADE)
    period = ForeignKey(Period, on_delete=CASCADE)

    class Meta:
        constraints: Final = [
            UniqueConstraint(
                fields=["owner", "period"],
                name="unique_ledger_per_period_for_each_member",
            ),
        ]

    def __str__(self):
        return f"{self.owner}"
