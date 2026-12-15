from django.db.models import CharField, Model


class Bar(Model):
    """A 'hybel' which a gang can be related to"""

    name = CharField(max_length=100, unique=True)

    def __str__(self):
        return f"{self.name}"
