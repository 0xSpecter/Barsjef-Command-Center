from typing import Final

from rest_framework.serializers import ModelSerializer

from ..models import Template


class TemplateSerializer(ModelSerializer):
    """Template serializer"""

    class Meta:
        model = Template
        fields: Final = [
            "id",
            "title",
            "props",
            "default_to_list",
            "default_from_address",
            "default_to_address",
        ]
