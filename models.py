from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator


class Review(models.Model):
    """
    Review model to store user reviews for places/restaurants.
    """
    name = models.CharField(max_length=100, help_text="Reviewer's name")
    rating = models.IntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        help_text="Rating from 1 to 5 stars"
    )
    comment = models.TextField(help_text="Review comment/description")
    place = models.CharField(
        max_length=150, 
        default="Alappuzha",
        help_text="Name of the place being reviewed"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.place} ({self.rating}⭐)"
