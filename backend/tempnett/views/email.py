from django.http import HttpResponse


def get_email(request):
    return HttpResponse("Getter Mail")
