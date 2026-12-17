from typing import Final

from rest_framework.serializers import HyperlinkedModelSerializer

from ..models import Email


class EmailSerializer(HyperlinkedModelSerializer):
    class Meta:
        model = Email
        fields: Final = []
