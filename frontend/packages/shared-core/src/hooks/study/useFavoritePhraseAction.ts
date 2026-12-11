import { useCallback, useState } from "react";
import { contentService } from "../../services/contentService";

export function useFavoritePhraseAction() {
  const [pendingPhraseId, setPendingPhraseId] = useState<number | null>(null);

  const favoritePhrase = useCallback(async (phraseId: number) => {
    setPendingPhraseId(phraseId);
    try {
      await contentService.favoritePhrase(phraseId);
    } finally {
      setPendingPhraseId(null);
    }
  }, []);

  return { favoritePhrase, pendingPhraseId };
}
