from django.urls import path, include
from rest_framework import routers
from .views import *

router = routers.DefaultRouter()
router.register(r'countries', CountryViewSet, basename='country')
router.register(r'leagues', LeagueViewSet)
router.register(r'characteristics', CharecteristicViewSet)
router.register(r'footballclubs', FootballClubViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
