from django.db import models

from apps.core.models import OwnedModel


class Entity(OwnedModel):
    class Status(models.TextChoices):
        DRAFT = 'draft', 'Draft'
        ACTIVE = 'active', 'Active'
        PAUSED = 'paused', 'Paused'
        ARCHIVED = 'archived', 'Archived'

    slug = models.SlugField(unique=True)
    display_name = models.CharField(max_length=160)
    summary = models.TextField(blank=True)
    cover_image_url = models.URLField(blank=True)
    status = models.CharField(max_length=24, choices=Status.choices, default=Status.DRAFT)
    category_name = models.CharField(max_length=120, blank=True)
    location_label = models.CharField(max_length=160, blank=True)
    rating = models.DecimalField(max_digits=3, decimal_places=2, null=True, blank=True)
    review_count = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['display_name']
        indexes = [
            models.Index(fields=['owner', 'status']),
            models.Index(fields=['slug']),
        ]

    def __str__(self):
        return self.display_name

