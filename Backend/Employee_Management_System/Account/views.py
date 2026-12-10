from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework import status
from rest_framework.response import Response
from django.contrib.auth.models import User
from .serializer import AuthSerializer

from django.contrib.auth import authenticate,login,logout

# Create your views here.
@api_view(["POST"])
def SignupView(request):
    if request.method=="POST":
        serializer=AuthSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=status.HTTP_200_OK)
        else:
            return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
@api_view(["POST"])
def LoginView(request):
    if request.method=="POST":
        username=request.data.get("username")
        password=request.data.get("password")
        user=authenticate(request,username=username,password=password)
        if user is not None:
            login(request,user)
            serializer=AuthSerializer(user)
            return Response(serializer.data,status=status.HTTP_200_OK)
        else:
            return Response(serializer.errors,status=status.HTTP_401_UNAUTHORIZED)
    else:
        return Response(status=status.HTTP_400_BAD_REQUEST)

@api_view(["POST"])
def LogoutView(request):
    logout(request)
    return Response({"Message":"Logout Successfully !..."},status=status.HTTP_200_OK)