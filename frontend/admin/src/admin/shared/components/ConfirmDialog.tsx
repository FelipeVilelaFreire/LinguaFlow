import type { ReactNode } from "react";
import { STRINGS } from "@linguaflow/shared-core";

export function ConfirmDialog({ children, onCancel, onConfirm, open, title }: { children: ReactNode; onCancel: () => void; onConfirm: () => void; open: boolean; title: string }) {
  if (!open) return null;
  return (
    <div className="admin-dialog-backdrop" role="presentation">
      <section className="admin-dialog" role="dialog" aria-modal="true" aria-label={title}>
        <h3>{title}</h3>
        <div>{children}</div>
        <div className="admin-dialog-actions">
          <button className="admin-button admin-button-secondary" type="button" onClick={onCancel}>{STRINGS.admin.actions.cancel}</button>
          <button className="admin-button admin-button-primary" type="button" onClick={onConfirm}>{STRINGS.admin.actions.confirm}</button>
        </div>
      </section>
    </div>
  );
}
