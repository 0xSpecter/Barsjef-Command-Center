from typing import Final

from django.db.models import ProtectedError
from rest_framework import permissions
from rest_framework.exceptions import ValidationError
from rest_framework.viewsets import ModelViewSet

from mail.models import MailAddress
from mail.serializers import MailAddressSerializer


class MailAddressViewSet(ModelViewSet):
    """Mail Address api endpoint"""

    queryset = MailAddress.objects.all().order_by("address")
    serializer_class = MailAddressSerializer
    permission_classes: Final = [permissions.AllowAny]

    def perform_destroy(self, instance):
        try:
            instance.delete()
        except ProtectedError:
            raise ValidationError("Address is the single address of a mail list.")
