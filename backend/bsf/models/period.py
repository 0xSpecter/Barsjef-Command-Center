from typing import Final

from django.db.models import (
    F,
    Q,
    CharField,
    CheckConstraint,
    DateField,
    Model,
)


class Period(Model):
    name = CharField(max_length=100, blank=True)

    start = DateField()
    end = DateField()
    bsf = DateField(null=True, blank=True)

    class Meta:
        constraints: Final = [
            CheckConstraint(
                condition=Q(start__lte=F("end")), name="period_start_before_end"
            ),
        ]

    def __str__(self):
        if self.name:
            return f"{self.name}"
        return f"{self.start} - {self.end}"
