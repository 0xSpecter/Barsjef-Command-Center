from typing import Final

from rest_framework.serializers import ModelSerializer

from ..models import Email


class EmailSerializer(ModelSerializer):
    """Email serializer"""

    class Meta:
        model = Email
        fields: Final = [
            "id",
            "title",
            "props",
            "address_list",
            "to_address",
            "from_address",
            "build_template",
            "sent_at",
            "sent",
        ]
        read_only_fields: Final = ["sent_at", "sent"]
