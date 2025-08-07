from django.contrib import admin
from django.urls import path,include

urlpatterns = [
    path('api/', include("apiview.urls")),
    path('admin/', admin.site.urls),
]
