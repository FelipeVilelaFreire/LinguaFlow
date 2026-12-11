import { useState } from 'react';
import { adminApi } from '../../shared/services/adminApi';

export const useAdminCreateController = ({ config, navigate }) => {
  const [formData, setFormData] = useState(config.initialFormData ?? {});
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const changeField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: null }));
  };

  const submit = async () => {
    setSaving(true);

    try {
      const payload = config.mapCreatePayload?.(formData) ?? formData;
      const created = await adminApi.post(config.apiEndpoint, payload);
      navigate(`/admin/${config.entity}/${created.id}`);
    } catch (err) {
      setErrors(err.payload ?? { _global: err.message });
    } finally {
      setSaving(false);
    }
  };

  return {
    errors,
    formData,
    saving,
    changeField,
    submit,
  };
};
