from django.urls import path
from .views import add_review, get_reviews

urlpatterns = [
    path('reviews/', get_reviews),
    path('reviews/create/', add_review),
]