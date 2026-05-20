import React from 'react';
import { STRINGS } from '@project/shared-core';
import TextField from '../../shared/components/forms/TextField/TextField';
import SelectField from '../../shared/components/forms/SelectField/SelectField';
import ReadOnlyField from '../../shared/components/forms/ReadOnlyField/ReadOnlyField';
import styles from './AdminInfoTab.module.css';

const T = STRINGS.admin.members;

const AdminInfoTab = ({ data, formData, isEditing, errors, onChange }) => {
  const value = isEditing ? formData : data;

  return (
    <div className={styles.grid}>
      <section className={styles.section}>
        <h2>{T.sections.identity}</h2>
        {isEditing ? (
          <>
            <TextField
              label={T.fields.displayName}
              value={value.displayName ?? ''}
              error={errors?.displayName}
              onChange={(nextValue) => onChange('displayName', nextValue)}
            />
            <TextField
              label={T.fields.email}
              value={value.email ?? ''}
              error={errors?.email}
              onChange={(nextValue) => onChange('email', nextValue)}
            />
          </>
        ) : (
          <>
            <ReadOnlyField label={T.fields.displayName} value={value.displayName} />
            <ReadOnlyField label={T.fields.email} value={value.email} />
          </>
        )}
      </section>

      <section className={styles.section}>
        <h2>{T.sections.access}</h2>
        {isEditing ? (
          <>
            <SelectField
              label={T.fields.role}
              value={value.role ?? ''}
              options={T.roleOptions}
              onChange={(nextValue) => onChange('role', nextValue)}
            />
            <SelectField
              label={T.fields.status}
              value={value.status ?? ''}
              options={T.statusOptions}
              onChange={(nextValue) => onChange('status', nextValue)}
            />
          </>
        ) : (
          <>
            <ReadOnlyField label={T.fields.role} value={T.roles[value.role] ?? value.role} />
            <ReadOnlyField label={T.fields.status} value={T.status[value.status] ?? value.status} />
          </>
        )}
      </section>
    </div>
  );
};

export default AdminInfoTab;
