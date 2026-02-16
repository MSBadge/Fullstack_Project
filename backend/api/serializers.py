from rest_framework import serializers
from .models import *

class CountrySerializer(serializers.ModelSerializer):
    class Meta:
        model = Contry
        fields = ['id', 'name']

class LeagueSerializer(serializers.ModelSerializer):
    class Meta:
        model = League
        fields = ['id', 'name']

class CharecteristicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Charecteristic
        fields = ['id', 'name']


class FootballClubSerializer(serializers.ModelSerializer):
    league_details = LeagueSerializer(source='league', read_only=True)
    country_details = CountrySerializer(source='contry', read_only=True)
    characteristic_names = serializers.StringRelatedField(source='charecteristic', many=True, read_only=True)

    class Meta:
        model = FootballClub
        fields = "__all__"

        def get_characteristic_names(self, obj):
            return [char.name for char in obj.charecteristic.all()]

