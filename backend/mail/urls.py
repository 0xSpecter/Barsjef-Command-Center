from django.urls import path

from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("template/", views.get_template, name="get_template"),
    path("email/", views.get_email, name="get_email"),
]
