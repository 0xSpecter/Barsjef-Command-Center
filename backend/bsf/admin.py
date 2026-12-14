from .models import Bar, Member, Ledger, Claim, Invoice, Period
from django.contrib import admin

# Register your models here.
admin.site.register([Bar, Member, Ledger, Claim, Invoice, Period])
