import type { ReactNode } from "react";

export function Button({ children, disabled, onClick, type = "button", variant = "primary" }: { children: ReactNode; disabled?: boolean; onClick?: () => void; type?: "button" | "submit"; variant?: "primary" | "secondary" | "ghost" }) {
  return <button className={`admin-button admin-button-${variant}`} disabled={disabled} type={type} onClick={onClick}>{children}</button>;
}

export function Card({ children, description, title }: { children: ReactNode; description?: string; title: string }) {
  return <section className="admin-card"><div className="admin-card-header"><h3>{title}</h3>{description ? <p>{description}</p> : null}</div>{children}</section>;
}

export function MetricCard({ detail, label, value }: { detail: ReactNode; label: string; value: ReactNode }) {
  return <article className="admin-metric-card"><span>{label}</span><strong>{value}</strong><small>{detail}</small></article>;
}

export function StatusChip({ children, tone = "neutral" }: { children: ReactNode; tone?: "good" | "warning" | "neutral" }) {
  return <span className={`admin-status-chip admin-status-${tone}`}>{children}</span>;
}

export function Spinner({ label }: { label: string }) {
  return <div className="admin-spinner"><span />{label}</div>;
}

export function EmptyState({ description, title, tone = "neutral" }: { description: string; title: string; tone?: "neutral" | "warning" }) {
  return <div className={`admin-empty admin-empty-${tone}`}><strong>{title}</strong><p>{description}</p></div>;
}

export function Tabs({ active, tabs, onChange }: { active: string; tabs: Array<{ key: string; label: string }>; onChange: (key: string) => void }) {
  return <div className="admin-tabs">{tabs.map((tab) => <button className={active === tab.key ? "active" : ""} key={tab.key} type="button" onClick={() => onChange(tab.key)}>{tab.label}</button>)}</div>;
}
