from typing import Final

from django.db.models import CASCADE, CharField, ForeignKey, Model, UniqueConstraint

from .gang import Gang


class Member(Model):
    """A member of a gang"""

    gang = ForeignKey(Gang, on_delete=CASCADE)

    first_name = CharField(max_length=50)
    middle_name = CharField(max_length=50, blank=True)
    last_name = CharField(max_length=50, blank=True)
    nickname = CharField(max_length=50, blank=True)

    class Meta:
        constraints: Final = [
            UniqueConstraint(
                fields=["first_name", "middle_name", "last_name"],
                name="member_no_duplicate_names",
            ),
        ]

    def __str__(self):
        name = " ".join(
            filter(None, [self.first_name, self.middle_name, self.last_name])
        )
        return f'{name}\n"{self.nickname}"' if self.nickname else name
