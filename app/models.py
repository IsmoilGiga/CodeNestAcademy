from django.db import models


class Application(models.Model):
    name = models.CharField(max_length=200)
    phone = models.CharField(max_length=20)

    def __str__(self):
        return self.name


class Mentors(models.Model):
    name = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    description = models.TextField()
    image = models.ImageField()
    linkedin = models.URLField(blank=True)
    github = models.URLField(blank=True)


class Portfolio(models.Model):
    CATEGORY_CHOICES = [
        ('web', 'Web Development'),
        ('mobile', 'Mobile App'),
        ('design', 'UI/UX Design'),
    ]

    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField()
    role = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='web')

    def __str__(self):
        return self.title