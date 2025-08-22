from django.shortcuts import render
from django.shortcuts import render
from rest_framework import viewsets     
from .models import Student
from .serializers import StudentSerializers
from django_filters.rest_framework import DjangoFilterBackend

# Create your views here.
class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class=StudentSerializers
    filter_backends=[DjangoFilterBackend]
    filterset_fields=["id","name"]
    ordering=["age"]
    ordering_fields=["name","id"]