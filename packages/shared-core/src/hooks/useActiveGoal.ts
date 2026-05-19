import { useEffect, useState } from "react";
import { contentService } from "../services/contentService";
import type { Goal } from "../types/content";

const listeners = new Set<(goal: Goal | null) => void>();

export function notifyActiveGoalChanged(goal: Goal | null) {
  listeners.forEach((listener) => listener(goal));
}

export function useActiveGoal() {
  const [goal, setGoal] = useState<Goal | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const listener = (nextGoal: Goal | null) => setGoal(nextGoal);
    listeners.add(listener);
    setIsLoading(true);

    contentService.getCurrentGoal()
      .then((nextGoal) => {
        if (!cancelled) setGoal(nextGoal);
      })
      .catch(() => {
        if (!cancelled) setGoal(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
      listeners.delete(listener);
    };
  }, []);

  return { goal, isLoading };
}
