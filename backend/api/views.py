from django.shortcuts import render
from rest_framework import viewsets, permissions
from .models import *
from .serializers import *
from rest_framework.response import Response

class CountryViewSet(viewsets.ModelViewSet):
    queryset = Contry.objects.all()
    serializer_class = CountrySerializer
    permission_classes = [permissions.AllowAny]

    def list(self, request):
        queryset = Contry.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)

class LeagueViewSet(viewsets.ModelViewSet):
    queryset = League.objects.all()
    serializer_class = LeagueSerializer
    permission_classes = [permissions.AllowAny]

    def list(self, request):
        queryset = League.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)

class CharecteristicViewSet(viewsets.ModelViewSet):
    queryset = Charecteristic.objects.all()
    serializer_class = CharecteristicSerializer
    permission_classes = [permissions.AllowAny]

    def list(self, request):
        queryset = Charecteristic.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)

class FootballClubViewSet(viewsets.ModelViewSet):
    queryset = FootballClub.objects.all()
    serializer_class = FootballClubSerializer
    permission_classes = [permissions.AllowAny]

    def list(self, request):
        queryset = FootballClub.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)

    def create(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        else:
            return Response(serializer.errors, status=400)
        

    def retrieve(self, request, pk=None):
        queryset = self.get_queryset().filter(pk=pk).first()
        serializer = self.serializer_class(queryset)
        return Response(serializer.data)
    

    def update(self, request, pk=None):
        queryset =  self.get_queryset().filter(pk=pk).first()
        serializer = self.serializer_class(queryset, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
    def destroy(self, request, pk=None):
        queryset = self.get_queryset().filter(pk=pk).first()
        if queryset:
            queryset.delete()
            return Response(status=204)
        else:
            return Response(status=404)        
