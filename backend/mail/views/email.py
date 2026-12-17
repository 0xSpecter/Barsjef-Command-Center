from typing import Final

from rest_framework import permissions
from rest_framework.exceptions import ValidationError
from rest_framework.viewsets import ModelViewSet

from mail.models import Email
from mail.serializers import EmailSerializer


class EmailViewSet(ModelViewSet):
    """Email api endpoint"""

    queryset = Email.objects.select_related(
        "address_list", "to_address", "from_address", "build_template"
    ).order_by("-id")
    serializer_class = EmailSerializer
    permission_classes: Final = [permissions.AllowAny]

    def perform_update(self, serializer):
        if serializer.instance.sent:
            raise ValidationError("Sent emails can't be edited")
        serializer.save()

    def perform_destroy(self, instance):
        if instance.sent:
            raise ValidationError("Sent emails can't be deleted")
        instance.delete()

    # TODO create send
