from django.db import models

class Contry(models.Model):
    name = models.CharField(max_length=250, unique=True)
    created = models.DateTimeField(auto_now_add=True)
    modefied = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class League(models.Model):
    name = models.CharField(max_length=250, unique=True)
    created = models.DateTimeField(auto_now_add=True)
    modefied = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class Charecteristic(models.Model):
    name = models.CharField(max_length=250, unique=True)
    created = models.DateTimeField(auto_now_add=True)
    modefied = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class FootballClub(models.Model):
    name = models.CharField(max_length=250, unique=True)
    description = models.TextField()
    attndance = models.IntegerField(null=True)
    city = models.CharField(max_length=100)
    contry = models.ForeignKey(to=Contry, on_delete=models.CASCADE)
    league = models.ForeignKey(to=League, on_delete=models.CASCADE)
    charecteristic = models.ManyToManyField(Charecteristic)
    created = models.DateTimeField(auto_now_add=True)
    modefied = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
        