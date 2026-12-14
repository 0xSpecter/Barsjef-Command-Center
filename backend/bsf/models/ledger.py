from django.db.models import CASCADE, ForeignKey, Model

from .member import Member
from .period import Period


class Ledger(Model):
    owner = ForeignKey(Member, on_delete=CASCADE)
    period = ForeignKey(Period, on_delete=CASCADE)

    def __str__(self):
        return f"{self.owner}"
