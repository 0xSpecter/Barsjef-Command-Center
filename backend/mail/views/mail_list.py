from typing import Final

from rest_framework import permissions
from rest_framework.viewsets import ModelViewSet

from mail.models import MailList
from mail.serializers import MailListSerializer


class MailListViewSet(ModelViewSet):
    """Mail List api endpoint"""

    queryset = (
        MailList.objects.select_related("single")
        .prefetch_related("mail_addresses")
        .order_by("title")
    )
    serializer_class = MailListSerializer
    permission_classes: Final = [permissions.AllowAny]
