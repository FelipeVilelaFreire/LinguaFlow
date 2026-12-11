import { STRINGS } from "@linguaflow/shared-core";
import { Panel } from "../../shared/components/Panel";
import type { AdminAppConfig } from "../../shared/types";

type DashboardRecord = { label: string; value: number; detail: string };

const A = STRINGS.admin.apps;
const D = STRINGS.admin.dashboard;
const F = STRINGS.admin.shared.fields;

export const dashboardConfig: AdminAppConfig<DashboardRecord> = {
  key: "dashboard",
  group: "operation",
  icon: "DB",
  title: A.dashboard.title,
  description: A.dashboard.description,
  searchPlaceholder: STRINGS.admin.app.search,
  getRecords: (data) => [
    { label: A.users.title, value: data.summary?.users ?? 0, detail: D.staffUsers(data.summary?.staff_users ?? 0) },
    { label: A.goals.title, value: data.summary?.active_goals ?? 0, detail: D.totalGoals(data.summary?.goals ?? 0) },
    { label: F.phrases, value: data.summary?.phrases ?? 0, detail: D.lessonCount(data.summary?.lessons ?? 0) },
    { label: A.progress.title, value: data.summary?.completions ?? 0, detail: D.srsCount(data.summary?.progress_entries ?? 0) },
  ],
  columns: [
    { key: "label", label: F.title, value: (row) => row.label },
    { key: "value", label: F.total, value: (row) => row.value },
    { key: "detail", label: F.description, value: (row) => row.detail },
  ],
  getMetrics: (data) => [
    { label: A.users.title, value: data.summary?.users ?? 0 },
    { label: A.content.title, value: data.summary?.phrases ?? 0, detail: D.phraseDetail },
    { label: A.adventure.title, value: data.adventure?.phases.length ?? 0, detail: D.phaseDetail },
    { label: A.progress.title, value: data.summary?.completions ?? 0, detail: D.completionDetail },
  ],
  renderAside: (data) => (
    <div className="admin-stack">
      <Panel eyebrow={A.content.title} title={D.contentHealth}>
        <div className="admin-inline-row">
          <strong>{F.phrases}</strong>
          <span>{data.summary?.phrases ?? 0}</span>
        </div>
        <div className="admin-inline-row">
          <strong>{F.phases}</strong>
          <span>{data.adventure?.phases.length ?? 0}</span>
        </div>
        <div className="admin-inline-row">
          <strong>{STRINGS.adventure.inventory}</strong>
          <span>{data.adventure?.items.length ?? 0}</span>
        </div>
      </Panel>
      <Panel eyebrow={A.progress.title} title={D.learnerHealth}>
        <div className="admin-inline-row">
          <strong>{A.goals.title}</strong>
          <span>{data.summary?.active_goals ?? 0}</span>
        </div>
        <div className="admin-inline-row">
          <strong>{D.completionDetail}</strong>
          <span>{data.summary?.completions ?? 0}</span>
        </div>
        <div className="admin-inline-row">
          <strong>SRS</strong>
          <span>{data.summary?.progress_entries ?? 0}</span>
        </div>
      </Panel>
      <Panel eyebrow={A.system.title} title={D.nextOperations}>
        <span>{D.nextOperationsDetail}</span>
      </Panel>
    </div>
  ),
};
