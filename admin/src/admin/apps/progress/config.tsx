import { STRINGS } from "@linguaflow/shared-core";
import { Badge } from "../../shared/components/Badge";
import type { AdminAppConfig } from "../../shared/types";
import { formatDate } from "../../shared/utils/format";

type ProgressRecord = {
  id: number;
  user: string;
  phrase: string;
  status: string;
  correct_count: number;
  incorrect_count: number;
  review_due: string | null;
};

const F = STRINGS.admin.shared.fields;

export const progressConfig: AdminAppConfig<ProgressRecord> = {
  key: "progress",
  group: "operation",
  icon: "PR",
  title: STRINGS.admin.apps.progress.title,
  description: STRINGS.admin.apps.progress.description,
  searchPlaceholder: STRINGS.admin.searchPlaceholders.progress,
  getRecords: (data) => data.progress?.progress_entries ?? [],
  columns: [
    { key: "user", label: F.user, value: (row) => row.user || "-" },
    { key: "phrase", label: F.phrase, value: (row) => row.phrase },
    { key: "status", label: F.status, value: (row) => <Badge>{row.status}</Badge> },
    { key: "correct", label: STRINGS.admin.shared.status.yes, value: (row) => row.correct_count },
    { key: "wrong", label: F.errors, value: (row) => row.incorrect_count },
    { key: "review", label: F.review, value: (row) => formatDate(row.review_due) },
  ],
  getMetrics: (data) => [
    { label: STRINGS.admin.dashboard.completionDetail, value: data.progress?.completions.length ?? 0 },
    { label: "SRS", value: data.progress?.progress_entries.length ?? 0 },
    { label: F.progress, value: data.progress?.word_mastery.length ?? 0 },
    { label: STRINGS.history.bestStreak, value: data.progress?.streaks.length ?? 0 },
  ],
};
