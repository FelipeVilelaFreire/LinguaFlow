import React from 'react';
import { STRINGS } from '@project/shared-core';
import Button from '../../shared/components/Button/Button';
import styles from './AdminWarningDialog.module.css';

const AdminWarningDialog = ({
  isOpen,
  tone = 'warning',
  icon = 'fa-triangle-exclamation',
  title,
  description,
  confirmLabel,
  cancelLabel,
  loading,
  onConfirm,
  onCancel,
}) => {
  const C = STRINGS.admin.common;

  if (!isOpen) return null;

  return (
    <div className={styles.layer} role="presentation">
      <button type="button" className={styles.backdrop} aria-label={cancelLabel ?? C.cancel} onClick={onCancel} />
      <section className={styles.dialog} role="alertdialog" aria-modal="true" aria-label={title} data-tone={tone}>
        <span className={styles.icon} aria-hidden="true">
          <i className={`fas ${icon}`} />
        </span>
        <div className={styles.copy}>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <footer className={styles.actions}>
          <Button variant="ghost" onClick={onCancel}>
            {cancelLabel ?? C.cancel}
          </Button>
          <Button variant={tone === 'danger' ? 'danger' : 'primary'} loading={loading} onClick={onConfirm}>
            {confirmLabel ?? C.confirm}
          </Button>
        </footer>
      </section>
    </div>
  );
};

export default AdminWarningDialog;

