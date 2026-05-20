'use client';

import styles from './WarningDialog.module.css';

type WarningDialogProps = {
  isOpen: boolean;
  tone?: 'warning' | 'danger';
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
};

const WarningDialog = ({
  isOpen,
  tone = 'warning',
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: WarningDialogProps) => {
  if (!isOpen) return null;

  return (
    <div className={styles.layer}>
      <button type="button" className={styles.backdrop} aria-label={cancelLabel} onClick={onCancel} />
      <section className={styles.dialog} role="alertdialog" aria-modal="true" aria-label={title} data-tone={tone}>
        <div className={styles.copy}>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <footer className={styles.actions}>
          <button type="button" onClick={onCancel}>{cancelLabel}</button>
          <button type="button" onClick={onConfirm}>{confirmLabel}</button>
        </footer>
      </section>
    </div>
  );
};

export default WarningDialog;

