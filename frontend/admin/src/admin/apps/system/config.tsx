import { STRINGS } from "@linguaflow/shared-core";
import { Badge } from "../../shared/components/Badge";
import type { AdminAppConfig } from "../../shared/types";

type SystemRecord = { name: string; label: string; models: string; status: string };

const A = STRINGS.admin.apps;
const F = STRINGS.admin.shared.fields;
const S = STRINGS.admin.shared.status;

const RECORDS: SystemRecord[] = [
  { name: "accounts", label: A.users.title, models: A.users.description, status: S.connected },
  { name: "goals", label: A.goals.title, models: A.goals.description, status: S.connected },
  { name: "learning", label: A.learning.title, models: A.learning.description, status: S.connected },
  { name: "progress", label: A.progress.title, models: A.progress.description, status: S.connected },
  { name: "adventure", label: A.adventure.title, models: A.adventure.description, status: S.connected },
];

export const systemConfig: AdminAppConfig<SystemRecord> = {
  key: "system",
  group: "system",
  icon: "SY",
  title: STRINGS.admin.apps.system.title,
  description: STRINGS.admin.apps.system.description,
  searchPlaceholder: STRINGS.admin.searchPlaceholders.system,
  getRecords: () => RECORDS,
  columns: [
    { key: "name", label: F.name, value: (row) => <code>{row.name}</code> },
    { key: "label", label: F.title, value: (row) => row.label },
    { key: "models", label: F.description, value: (row) => row.models },
    { key: "status", label: F.status, value: (row) => <Badge tone="good">{row.status}</Badge> },
  ],
};
