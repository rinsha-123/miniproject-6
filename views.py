from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.reverse import reverse
from .models import Review
from .serializers import ReviewSerializer
from django.shortcuts import render

def home(request):
    return render(request, 'annaporna.html')

@api_view(['GET'])
def api_root(request):
    """
    API root endpoint showing available endpoints.
    """
    return Response({
        'message': 'Welcome to Alappuzha NaviGo API',
        'endpoints': {
            'reviews': reverse('review-list', request=request),
        },
        'documentation': {
            'GET /api/reviews/': 'Get all reviews',
            'POST /api/reviews/': 'Create a new review',
            'GET /api/reviews/{id}/': 'Get a specific review',
            'PUT /api/reviews/{id}/': 'Update a review',
            'DELETE /api/reviews/{id}/': 'Delete a review',
        }
    })


class ReviewViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing reviews.
    
    Provides standard CRUD operations:
    - GET /api/reviews/ - List all reviews
    - POST /api/reviews/ - Create new review
    - GET /api/reviews/{id}/ - Get specific review
    - PUT /api/reviews/{id}/ - Update review
    - DELETE /api/reviews/{id}/ - Delete review
    """
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer

    def create(self, request, *args, **kwargs):
        """
        Override create to add custom response.
        """
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(
            {
                'message': 'Review submitted successfully!',
                'data': serializer.data
            },
            status=status.HTTP_201_CREATED
        )

    def destroy(self, request, *args, **kwargs):
        """
        Override destroy to add custom response.
        """
        instance = self.get_object()
        self.perform_destroy(instance)
        return Response(
            {'message': 'Review deleted successfully!'},
            status=status.HTTP_204_NO_CONTENT
        )
