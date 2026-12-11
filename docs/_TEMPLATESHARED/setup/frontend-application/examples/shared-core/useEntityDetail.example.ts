import { useEffect, useMemo, useState } from 'react';
import type { Entity, EntityDetailViewModel } from './entityTypes.example';
import { entityStrings as S } from './entityStrings.example';

export const useEntityDetail = (
  service: { getById(id: string): Promise<Entity> },
  id: string
): EntityDetailViewModel => {
  const [entity, setEntity] = useState<Entity | null>(null);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    service.getById(id)
      .then((row) => { if (!cancelled) setEntity(row); })
      .catch((err) => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [service, id]);

  return useMemo(() => ({
    entity,
    title: entity?.displayName ?? S.detail.fallbackTitle,
    subtitle: entity?.categoryName ?? entity?.locationLabel ?? '',
    sections: [
      { key: 'overview', label: S.detail.sections.overview },
      { key: 'details', label: S.detail.sections.details },
      { key: 'reviews', label: S.detail.sections.reviews },
      { key: 'system', label: S.detail.sections.system },
    ],
    labels: {
      category: S.form.category,
      close: S.detail.close,
      closeIcon: S.detail.closeIcon,
      location: S.form.location,
      status: S.detail.status,
    },
    isInfoOpen,
    openInfo: () => setIsInfoOpen(true),
    closeInfo: () => setIsInfoOpen(false),
    primaryActionLabel: S.detail.primaryAction,
    loading,
    error,
  }), [entity, error, isInfoOpen, loading]);
};
