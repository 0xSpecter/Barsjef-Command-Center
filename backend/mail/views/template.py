from typing import Final

from rest_framework import permissions
from rest_framework.viewsets import ModelViewSet

from mail.models import Template
from mail.serializers import TemplateSerializer


class TemplateViewSet(ModelViewSet):
    """Template api endpoint"""

    queryset = Template.objects.select_related(
        "default_to_list", "default_to_address", "default_from_address"
    ).order_by("title")
    serializer_class = TemplateSerializer
    permission_classes: Final = [permissions.AllowAny]
