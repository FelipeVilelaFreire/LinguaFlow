import { useEffect, useState } from 'react';
import { adminApi } from '../../shared/services/adminApi';

export const useAdminAccountProfileController = () => {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({});
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const loadProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = await adminApi.get('/admin/profile/');
      setProfile(payload);
      setFormData(payload);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const changeField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const saveProfile = async () => {
    setSaving(true);
    try {
      const next = await adminApi.patch('/admin/profile/', formData);
      setProfile(next);
      setFormData(next);
    } finally {
      setSaving(false);
    }
  };

  return {
    activeTab,
    error,
    formData,
    loading,
    profile,
    saving,
    changeField,
    loadProfile,
    saveProfile,
    setActiveTab,
  };
};

