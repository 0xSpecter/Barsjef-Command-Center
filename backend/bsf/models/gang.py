from typing import Final

from django.db.models import SET_NULL, CharField, ForeignKey, Model, UniqueConstraint
from .bar import Bar


class Gang(Model):
    acronym = CharField(max_length=10)
    name = CharField(max_length=100, blank=True)

    bar = ForeignKey(
        Bar, on_delete=SET_NULL, null=True, blank=True, related_name="gangs"
    )

    class Meta:
        constraints: Final = [
            UniqueConstraint(fields=["acronym"], name="unique_gang_acronym"),
        ]

    def __str__(self):
        return f"{self.acronym}"
