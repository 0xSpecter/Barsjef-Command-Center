from typing import Final

from rest_framework.serializers import ModelSerializer

from ..models import MailAddress


class MailAddressSerializer(ModelSerializer):
    """Mail Address serializer"""

    class Meta:
        model = MailAddress
        fields: Final = ["id", "address", "external", "controlled"]
