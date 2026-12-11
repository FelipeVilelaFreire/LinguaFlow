import { useEffect, useState } from 'react';
import { adminApi } from '../../shared/services/adminApi';

export const useAdminDashboardController = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    adminApi.get('/admin/dashboard/')
      .then((payload) => { if (!cancelled) setData(payload); })
      .catch((err) => { if (!cancelled) setError(err); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [reloadToken]);

  return {
    activity: data?.recentActivity ?? [],
    error,
    loading,
    metrics: data?.metrics ?? [],
    queues: data?.queues ?? [],
    retry: () => setReloadToken((current) => current + 1),
  };
};
