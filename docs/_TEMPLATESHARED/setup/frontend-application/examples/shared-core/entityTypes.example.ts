export type EntityId = string;

export type EntityStatus = 'draft' | 'active' | 'paused' | 'archived';

export type EntityDto = {
  id: string;
  slug: string;
  display_name: string;
  summary: string | null;
  cover_image_url: string | null;
  status: EntityStatus;
  category_name: string | null;
  location_label: string | null;
  rating: number | null;
  review_count: number;
  created_at: string;
  updated_at: string;
};

export type Entity = {
  id: EntityId;
  slug: string;
  displayName: string;
  summary: string;
  coverImageUrl: string | null;
  status: EntityStatus;
  categoryName: string | null;
  locationLabel: string | null;
  rating: number | null;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
};

export type EntityFormValues = {
  displayName: string;
  summary: string;
  categoryId: string;
  locationLabel: string;
  status: EntityStatus;
};

export type EntityListViewModel = {
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  search: string;
  setSearch: (value: string) => void;
  cardLabels: {
    category: string;
    location: string;
    status: Record<EntityStatus, string>;
  };
  entities: Entity[];
  loading: boolean;
  error: string | null;
  emptyTitle: string;
  emptyDescription: string;
};

export type EntityDetailViewModel = {
  entity: Entity | null;
  title: string;
  subtitle: string;
  sections: Array<{
    key: 'overview' | 'details' | 'reviews' | 'system';
    label: string;
  }>;
  labels: {
    category: string;
    close: string;
    closeIcon: string;
    location: string;
    status: Record<EntityStatus, string>;
  };
  isInfoOpen: boolean;
  openInfo: () => void;
  closeInfo: () => void;
  primaryActionLabel: string;
  loading: boolean;
  error: string | null;
};
