from django.urls import include, path
from rest_framework import routers

from . import views

router = routers.DefaultRouter()
router.register(r"templates", views.TemplateViewSet)
router.register(r"emails", views.EmailViewSet)
router.register(r"lists", views.MailListViewSet)
router.register(r"addresses", views.MailAddressViewSet)

urlpatterns = [path("", include(router.urls))]
