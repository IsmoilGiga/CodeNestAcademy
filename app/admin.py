from django.contrib import admin
from .models import Mentors, Portfolio, Application  # Register your models here.

admin.site.register(Mentors)
admin.site.register(Portfolio)
admin.site.register(Application)