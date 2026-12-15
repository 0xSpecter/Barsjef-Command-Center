from django.contrib import admin

from .models import Bar, Claim, Gang, Invoice, Ledger, Member, Period

admin.site.register([Bar, Member, Ledger, Claim, Invoice, Period, Gang])
