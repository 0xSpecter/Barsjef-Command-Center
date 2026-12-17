from typing import Final

from rest_framework import permissions, viewsets

from mail.models import Template
from mail.serializers import TemplateSerializer


class TemplateViewSet(viewsets.ModelViewSet):
    """Template api endpoint"""

    queryset = Template.objects.all()
    serializer_class = TemplateSerializer
    permission_classes: Final = [permissions.IsAuthenticated]
