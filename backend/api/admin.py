from django.contrib import admin
from .models import Contry, League, Charecteristic, FootballClub

@admin.register(Contry)
class ContryAdmin(admin.ModelAdmin):
    list_display = ['name', 'created', 'modefied']
    search_fields = ['name']
    list_filter = ['created', 'modefied']

@admin.register(League)
class LeagueAdmin(admin.ModelAdmin):
    list_display = ['name', 'created', 'modefied']
    search_fields = ['name']
    list_filter = ['created', 'modefied']   

@admin.register(Charecteristic)
class CharecteristicAdmin(admin.ModelAdmin):
    list_display = ['name', 'created', 'modefied']
    search_fields = ['name']
    list_filter = ['created', 'modefied']


@admin.register(FootballClub)
class FootballClubAdmin(admin.ModelAdmin):
    list_display = ['name', 'description', 'attndance', 'city', 'contry', 'league', 'created', 'modefied']
    search_fields = ['name', 'description', 'city']
    list_filter = ['created', 'modefied']