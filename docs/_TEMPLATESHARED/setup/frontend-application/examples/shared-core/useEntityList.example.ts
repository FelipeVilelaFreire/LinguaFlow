import { useEffect, useMemo, useState } from 'react';
import type { Entity, EntityListViewModel } from './entityTypes.example';
import { entityStrings as S } from './entityStrings.example';

export const useEntityList = (
  service: { list(params?: { search?: string; status?: string }): Promise<Entity[]> }
): EntityListViewModel => {
  const [search, setSearch] = useState('');
  const [entities, setEntities] = useState<Entity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    service.list({ search: search.trim() || undefined })
      .then((rows) => { if (!cancelled) setEntities(rows); })
      .catch((err) => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [service, search]);

  return useMemo(() => ({
    title: S.list.title,
    subtitle: S.list.subtitle,
    searchPlaceholder: S.list.searchPlaceholder,
    search,
    setSearch,
    cardLabels: {
      category: S.form.category,
      location: S.form.location,
      status: S.detail.status,
    },
    entities,
    loading,
    error,
    emptyTitle: S.list.emptyTitle,
    emptyDescription: S.list.emptyDescription,
  }), [entities, error, loading, search]);
};
