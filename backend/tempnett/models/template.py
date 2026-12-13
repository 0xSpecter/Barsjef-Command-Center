from django.db.models import EmailField, JSONField, CharField, Model


class Template(Model):
    title = CharField(max_length=60)
    props = JSONField(default=dict, blank=True)

    default_to_address = EmailField(blank=True)
    default_from_address = EmailField(blank=True)

    def __str__(self):
        return f"Template {self.title}"
