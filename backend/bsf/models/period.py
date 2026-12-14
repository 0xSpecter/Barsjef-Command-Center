from django.db.models import (
    CharField,
    DateField,
    Model,
)


class Period(Model):
    name = CharField(max_length=100, blank=True)

    start = DateField()
    end = DateField()
    bsf = DateField(null=True, blank=True)

    def __str__(self):
        return f"{self.start} - {self.end}"
