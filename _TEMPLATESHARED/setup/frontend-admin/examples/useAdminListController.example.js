import { useEffect, useState } from 'react';
import { adminApi } from '../../shared/services/adminApi';

export const useAdminListController = ({ config, navigate }) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ field: '', direction: 'asc' });
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadRows = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = {
          search: search.trim() || undefined,
          ordering: sort.field
            ? `${sort.direction === 'desc' ? '-' : ''}${sort.field}`
            : undefined,
          ...Object.fromEntries(
            Object.entries(filters).filter(([, value]) => value !== '' && value !== 'all')
          ),
          ...(config.listParams ?? {}),
        };

        const result = await adminApi.get(config.apiEndpoint, params);
        if (!cancelled) setRows(result.results ?? result);
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadRows();
    return () => {
      cancelled = true;
    };
  }, [config.apiEndpoint, config.listParams, search, filters, sort, reloadToken]);

  const handleSort = (field) => {
    setSort((current) => ({
      field,
      direction: current.field === field && current.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await adminApi.delete(`${config.apiEndpoint}${deleteTarget.id}/`);
    setRows((current) => current.filter((row) => row.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return {
    deleteTarget,
    error,
    filters,
    loading,
    rows,
    search,
    selectedIds,
    sort,
    create: () => navigate(`/admin/${config.entity}/add`),
    deleteSelected: handleDelete,
    editRow: (row) => navigate(`/admin/${config.entity}/${row.id}`),
    retry: () => setReloadToken((current) => current + 1),
    setDeleteTarget,
    setFilters,
    setSearch,
    setSelectedIds,
    sortBy: handleSort,
  };
};
