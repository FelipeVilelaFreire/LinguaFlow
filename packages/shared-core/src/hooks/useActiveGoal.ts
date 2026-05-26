import { useEffect, useState } from "react";
import { contentService } from "../services/contentService";
import type { Goal } from "../types/content";

const listeners = new Set<(goal: Goal | null) => void>();
let cachedGoal: Goal | null = null;
let hasCachedGoal = false;
let currentGoalRequest: Promise<Goal | null> | null = null;

function withActiveGoalTimeout(request: Promise<Goal | null>) {
  return Promise.race([
    request,
    new Promise<null>((resolve) => setTimeout(() => resolve(null), 2500)),
  ]);
}

export function notifyActiveGoalChanged(goal: Goal | null) {
  cachedGoal = goal;
  hasCachedGoal = true;
  listeners.forEach((listener) => listener(goal));
}

export function useActiveGoal() {
  const [goal, setGoal] = useState<Goal | null>(cachedGoal);
  const [isLoading, setIsLoading] = useState(!hasCachedGoal);

  useEffect(() => {
    let cancelled = false;
    const listener = (nextGoal: Goal | null) => setGoal(nextGoal);
    listeners.add(listener);
    setIsLoading(!hasCachedGoal);

    const request = currentGoalRequest ?? withActiveGoalTimeout(contentService.getCurrentGoal())
      .then((nextGoal) => {
        cachedGoal = nextGoal;
        hasCachedGoal = true;
        listeners.forEach((entry) => entry(nextGoal));
        return nextGoal;
      })
      .catch(() => {
        cachedGoal = null;
        hasCachedGoal = true;
        listeners.forEach((entry) => entry(null));
        return null;
      })
      .finally(() => {
        currentGoalRequest = null;
        if (!cancelled) setIsLoading(false);
      });
    currentGoalRequest = request;

    request.then((nextGoal) => {
      if (!cancelled) setGoal(nextGoal);
    });

    return () => {
      cancelled = true;
      listeners.delete(listener);
    };
  }, []);

  return { goal, isLoading };
}
