from django.contrib import admin

from .models import Email, MailAddress, MailList, Template

admin.site.register([Template, Email, MailAddress, MailList])
