from rest_framework import serializers
from .models import Review


class ReviewSerializer(serializers.ModelSerializer):
    """
    Serializer for Review model.
    Converts Review model instances to/from JSON.
    """
    class Meta:
        model = Review
        fields = ['id', 'name', 'rating', 'comment', 'place', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
