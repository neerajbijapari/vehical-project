from django.urls import path
from . import views

urlpatterns = [
    path('vehicles/', views.getdata),            
    path('vehicles/create/', views.create_vehicle), 
    path('vehicles/<int:id>/', views.update_vehicle),
    path('vehicles/<int:id>/', views.delete_vehicle),
 
]
