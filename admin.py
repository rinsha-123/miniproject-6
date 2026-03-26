from django.contrib import admin
from .models import Review


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('name', 'rating', 'place', 'created_at')
    list_filter = ('rating', 'place', 'created_at')
    search_fields = ('name', 'comment')
    ordering = ('-created_at',)
