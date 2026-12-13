from django.db.models import (
    SET_NULL,
    EmailField,
    ForeignKey,
    JSONField,
    Model,
    CharField,
)


class Email(Model):
    title = CharField(max_length=60)
    props = JSONField(default=dict, blank=True)

    to_address = EmailField()
    from_address = EmailField()

    build_template = ForeignKey(
        "Template",
        on_delete=SET_NULL,
        null=True,
        related_name="Emails",
    )

    def __str__(self):
        return f"Email {self.title}"
