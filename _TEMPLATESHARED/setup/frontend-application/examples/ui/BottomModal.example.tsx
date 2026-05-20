'use client';

import { ReactNode, useEffect } from 'react';
import { createPortal } from 'react-dom';
import styles from './BottomModal.module.css';

type BottomModalProps = {
  isOpen: boolean;
  closeIcon: string;
  closeLabel: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  onClose: () => void;
};

const BottomModal = ({
  isOpen,
  closeIcon,
  closeLabel,
  title,
  children,
  footer,
  onClose,
}: BottomModalProps) => {
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.layer}>
      <button className={styles.backdrop} onClick={onClose} aria-label={title} />
      <section className={styles.sheet} role="dialog" aria-modal="true" aria-label={title}>
        <div className={styles.handle} />
        <header className={styles.header}>
          <h2>{title}</h2>
          <button type="button" onClick={onClose} aria-label={closeLabel}>{closeIcon}</button>
        </header>
        <div className={styles.content}>{children}</div>
        {footer && <footer className={styles.footer}>{footer}</footer>}
      </section>
    </div>,
    document.body
  );
};

export default BottomModal;
