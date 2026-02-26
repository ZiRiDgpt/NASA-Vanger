from django.shortcuts import render
from .models import SliderPhoto


def home(request):
    photos = SliderPhoto.objects.select_related('image').filter(image__isnull=False)
    return render(request, 'home/index.html', {'photos': photos})
