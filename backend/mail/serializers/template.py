from typing import Final

from rest_framework.serializers import HyperlinkedModelSerializer

from ..models import Template


class TemplateSerializer(HyperlinkedModelSerializer):
    class Meta:
        model = Template
        fields: Final = [
            "title",
            "props",
            "default_to_list",
            "default_from_address",
            "default_to_address",
        ]
