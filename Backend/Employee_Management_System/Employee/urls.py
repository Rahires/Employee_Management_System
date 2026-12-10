from django.urls import path , include
from .views import *
from rest_framework import routers

router=routers.DefaultRouter()

router.register('Employee',EmployeeView)

urlpatterns=[
    path('Api/v1/',include(router.urls))
]