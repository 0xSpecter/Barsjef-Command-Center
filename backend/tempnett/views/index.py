from django.http import HttpResponse


def index(request):
    return HttpResponse("Hellow!! Good job matey")
