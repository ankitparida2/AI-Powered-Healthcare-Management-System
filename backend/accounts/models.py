from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):

    ROLE_CHOICES = [
        ('patient', 'Patient'),
        ('doctor', 'Doctor'),
        ('admin', 'Admin'),
    ]

    email = models.EmailField(unique=True)

    phone_number = models.CharField(max_length=15, blank=True)

    role = models.CharField(
        max_length=10,
        choices=ROLE_CHOICES,
        default='patient'
    )
# Create your models here.
# Create your models here.
