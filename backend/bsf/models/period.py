from typing import Final

from django.db.models import (
    CharField,
    CheckConstraint,
    DateField,
    F,
    Model,
    Q,
)


class Period(Model):
    """A date range from start to end, corrolated with BSF"""

    name = CharField(max_length=100, blank=True)

    start = DateField(verbose_name="start date")
    end = DateField(verbose_name="end date")
    bsf = DateField(verbose_name="BSF date", null=True, blank=True)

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
