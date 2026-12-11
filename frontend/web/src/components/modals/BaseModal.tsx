import type { CSSProperties, ReactNode } from "react";
import { X } from "lucide-react";
import styles from "./BaseModal.module.css";

export function BaseModal({
  children,
  closeLabel,
  onClose,
  panelClassName,
  style,
}: {
  children: ReactNode;
  closeLabel: string;
  onClose: () => void;
  panelClassName?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={styles.backdrop} role="presentation" onClick={onClose}>
      <section
        aria-modal="true"
        className={[styles.panel, panelClassName].filter(Boolean).join(" ")}
        role="dialog"
        style={style}
        onClick={(event) => event.stopPropagation()}
      >
        <button className={styles.closeButton} type="button" onClick={onClose} aria-label={closeLabel}>
          <X size={17} />
        </button>
        {children}
      </section>
    </div>
  );
}
