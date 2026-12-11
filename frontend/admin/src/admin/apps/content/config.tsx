import { STRINGS } from "@linguaflow/shared-core";
import type { AdminAppConfig } from "../../shared/types";

type ContentRecord = { id: number; slug: string; title: string; phrase_count: number; lesson_count: number };

const F = STRINGS.admin.shared.fields;

export const contentConfig: AdminAppConfig<ContentRecord> = {
  key: "content",
  group: "content",
  icon: "CT",
  title: STRINGS.admin.apps.content.title,
  description: STRINGS.admin.apps.content.description,
  searchPlaceholder: STRINGS.admin.searchPlaceholders.content,
  getRecords: (data) => data.content?.scenarios ?? [],
  columns: [
    { key: "title", label: F.title, value: (row) => row.title },
    { key: "slug", label: F.slug, value: (row) => row.slug },
    { key: "phrases", label: F.phrases, value: (row) => row.phrase_count },
    { key: "lessons", label: F.lessons, value: (row) => row.lesson_count },
  ],
  getMetrics: (data) => [
    { label: F.language, value: data.summary?.languages ?? 0 },
    { label: F.scenario, value: data.summary?.scenarios ?? 0 },
    { label: F.phrases, value: data.summary?.phrases ?? 0 },
  ],
};
