from rest_framework import serializers

from .models import Entity


class EntitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Entity
        fields = [
            'id',
            'slug',
            'display_name',
            'summary',
            'cover_image_url',
            'status',
            'category_name',
            'location_label',
            'rating',
            'review_count',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'rating', 'review_count', 'created_at', 'updated_at']

    def validate_display_name(self, value):
        if not value.strip():
            raise serializers.ValidationError('display_name_required')
        return value.strip()


class EntityCreateUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Entity
        fields = ['display_name', 'summary', 'cover_image_url', 'category_name', 'location_label', 'status']

