import { useEffect, useMemo, useState } from 'react';
import { adminApi } from '../../shared/services/adminApi';

const getDisplayName = (data, fallback) =>
  data?.displayName || data?.name || data?.title || data?.email || fallback;

export const useAdminDetailController = ({ config, id, navigate }) => {
  const [data, setData] = useState(null);
  const [formData, setFormData] = useState({});
  const [activeTab, setActiveTab] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const visibleTabs = useMemo(
    () => (config.detailTabs ?? []).filter((tab) => !tab.shouldShowTab || tab.shouldShowTab(data)),
    [config.detailTabs, data]
  );

  const loadDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await adminApi.get(`${config.apiEndpoint}${id}/`);
      setData(result);
      setFormData(result);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [config.apiEndpoint, id]);

  useEffect(() => {
    if (activeTab >= visibleTabs.length) setActiveTab(0);
  }, [activeTab, visibleTabs.length]);

  const changeField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const save = async () => {
    setSaving(true);
    try {
      await adminApi.patch(`${config.apiEndpoint}${id}/`, config.mapUpdatePayload?.(formData) ?? formData);
      const fresh = await adminApi.get(`${config.apiEndpoint}${id}/`);
      setData(fresh);
      setFormData(fresh);
      setIsEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    await adminApi.delete(`${config.apiEndpoint}${id}/`);
    navigate(`/admin/${config.entity}`);
  };

  return {
    activeTab,
    confirmDelete,
    data,
    displayName: getDisplayName(data, config.singularTitle),
    error,
    formData,
    isEditing,
    loading,
    saving,
    statusBadges: config.getStatusBadges?.(data) ?? [],
    visibleTabs,
    cancelEdit: () => { setFormData(data); setIsEditing(false); },
    changeField,
    loadDetail,
    remove,
    save,
    setActiveTab,
    setConfirmDelete,
    startEdit: () => setIsEditing(true),
  };
};
