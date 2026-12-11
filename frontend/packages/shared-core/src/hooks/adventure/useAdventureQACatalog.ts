import { useEffect, useState } from "react";

import { adventureService } from "../../services/adventureService";
import { STRINGS } from "../../constants/strings";
import type { AdventureQACatalog } from "../../types/adventure";

export function useAdventureQACatalog(language?: string) {
  const [catalog, setCatalog] = useState<AdventureQACatalog | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setIsLoading(true);
    setError(null);
    adventureService
      .getQACatalog(language)
      .then((data) => {
        if (!alive) return;
        setCatalog(data);
      })
      .catch(() => {
        if (!alive) return;
        setError(STRINGS.adventure.qa.loadError);
      })
      .finally(() => {
        if (alive) setIsLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [language]);

  return { catalog, isLoading, error };
}
