import { useMemo } from "react";

export function useAdminDetailController<T extends { id: number | string }>(records: T[], id: string | undefined) {
  return useMemo(() => records.find((record) => String(record.id) === id) ?? null, [id, records]);
}
