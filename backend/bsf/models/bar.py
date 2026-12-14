from django.db.models import CharField, Model


class Bar(Model):
    name = CharField(max_length=100)
    gang = CharField(max_length=100, blank=True)

    def __str__(self):
        return f"{self.name}"
