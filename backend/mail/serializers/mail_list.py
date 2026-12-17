from typing import Final

from rest_framework.serializers import ModelSerializer

from ..models import MailList


class MailListSerializer(ModelSerializer):
    """Mail List serializer"""

    class Meta:
        model = MailList
        fields: Final = ["id", "title", "single", "mail_addresses"]
