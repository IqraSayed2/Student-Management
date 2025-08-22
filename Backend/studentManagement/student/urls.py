from django.urls import path, include
from rest_framework.routers import DefaultRouter   # dont need to create different urls every time, by json it will give data accordingly
from .views import StudentViewSet

router=DefaultRouter()
router.register(r'students', StudentViewSet)    # raw string is used bcoz without that it will consider / as an escape char like new line, etc

urlpatterns = [
    path('',include(router.urls))
]
