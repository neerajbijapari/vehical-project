from django.db import models

class Vehicle(models.Model):
    poster = models.URLField()
    model = models.CharField(max_length=100)
    brand = models.CharField(max_length=100)
    mileage = models.FloatField()
    speed = models.FloatField()
    category = models.CharField(max_length=100)
    price = models.FloatField()

    def __str__(self):
        return f"{self.brand} {self.model}"
