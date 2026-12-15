from django.db.models import SET_NULL, CharField, ForeignKey, Model

from .bar import Bar


class Gang(Model):
    """A gang (gjeng) at Studentersamfundet"""

    acronym = CharField(max_length=10, unique=True)
    name = CharField(max_length=100, blank=True, unique=True)

    bar = ForeignKey(
        Bar, on_delete=SET_NULL, null=True, blank=True, related_name="gangs"
    )

    def __str__(self):
        return f"{self.acronym}"
