import { STRINGS } from "@linguaflow/shared-core";
import { Badge } from "../../shared/components/Badge";
import type { AdminAppConfig } from "../../shared/types";

type LessonRecord = {
  id: number;
  title: string;
  day_number: number;
  scenario: string;
  module: string;
  objective: string;
  phrase_count: number;
  has_video: boolean;
};

const F = STRINGS.admin.shared.fields;

export const learningConfig: AdminAppConfig<LessonRecord> = {
  key: "learning",
  group: "content",
  icon: "ST",
  title: STRINGS.admin.apps.learning.title,
  description: STRINGS.admin.apps.learning.description,
  searchPlaceholder: STRINGS.admin.searchPlaceholders.learning,
  getRecords: (data) => data.learning?.lessons ?? [],
  columns: [
    { key: "day", label: F.day, value: (row) => row.day_number },
    { key: "title", label: F.title, value: (row) => row.title },
    { key: "module", label: F.module, value: (row) => row.module || "-" },
    { key: "scenario", label: F.scenario, value: (row) => row.scenario },
    { key: "phrases", label: F.phrases, value: (row) => row.phrase_count },
    { key: "video", label: F.video, value: (row) => <Badge tone={row.has_video ? "good" : "neutral"}>{row.has_video ? STRINGS.admin.shared.status.yes : STRINGS.admin.shared.status.no}</Badge> },
  ],
  getMetrics: (data) => [
    { label: F.module, value: data.learning?.modules.length ?? 0 },
    { label: F.lessons, value: data.summary?.lessons ?? 0 },
    { label: F.day, value: data.summary?.study_days ?? 0 },
  ],
};
