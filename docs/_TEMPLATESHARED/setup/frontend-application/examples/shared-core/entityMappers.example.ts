import type { Entity, EntityDto, EntityFormValues } from './entityTypes.example';

export const mapEntityDto = (dto: EntityDto): Entity => ({
  id: dto.id,
  slug: dto.slug,
  displayName: dto.display_name,
  summary: dto.summary ?? '',
  coverImageUrl: dto.cover_image_url,
  status: dto.status,
  categoryName: dto.category_name,
  locationLabel: dto.location_label,
  rating: dto.rating,
  reviewCount: dto.review_count,
  createdAt: new Date(dto.created_at),
  updatedAt: new Date(dto.updated_at),
});

export const mapEntityFormToPayload = (values: EntityFormValues) => ({
  display_name: values.displayName.trim(),
  summary: values.summary.trim() || null,
  category_id: values.categoryId || null,
  location_label: values.locationLabel.trim() || null,
  status: values.status,
});

export const createEntityFormInitialValues = (entity?: Entity | null): EntityFormValues => ({
  displayName: entity?.displayName ?? '',
  summary: entity?.summary ?? '',
  categoryId: '',
  locationLabel: entity?.locationLabel ?? '',
  status: entity?.status ?? 'draft',
});
