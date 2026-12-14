from django.db.models import CASCADE, CharField, ForeignKey, Model
from .bar import Bar


class Member(Model):
    bar = ForeignKey(Bar, on_delete=CASCADE)

    first_name = CharField(max_length=50)
    middle_name = CharField(max_length=50, blank=True)
    last_name = CharField(max_length=50, blank=True)
    nickname = CharField(max_length=50, blank=True)

    def __str__(self):
        name = " ".join(
            filter(None, [self.first_name, self.middle_name, self.last_name])
        )
        return f'{name}\n"{self.nickname}"' if self.nickname else name
