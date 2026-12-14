from django.urls import path
from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("template/", views.get_email, name="get_email"),
    path("email/", views.get_email, name="get_email"),
]
