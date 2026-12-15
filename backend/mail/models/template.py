from django.db.models import SET_NULL, ForeignKey, JSONField, CharField, Model

from .mail_list import MailList
from .mail_address import MailAddress


class Template(Model):
    title = CharField(max_length=100, unique=True)
    props = JSONField(default=dict, blank=True)

    default_to_list = ForeignKey(MailList, blank=True, null=True, on_delete=SET_NULL)
    default_to_address = ForeignKey(
        MailAddress, blank=True, null=True, related_name="templates_to", on_delete=SET_NULL
    )
    default_from_address = ForeignKey(
        MailAddress, blank=True, null=True, related_name="templates_from", on_delete=SET_NULL
    )

    def __str__(self):
        return f"{self.title}"
