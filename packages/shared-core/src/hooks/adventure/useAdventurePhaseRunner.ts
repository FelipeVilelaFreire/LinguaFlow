import { useCallback, useEffect, useState } from "react";
import { STRINGS } from "../../constants/strings";
import { adventureService } from "../../services/adventureService";
import type { ApiAdventurePhase, ApiUserChest, EarnedItemData } from "../../types/adventure";
import type { PhaseSection } from "../../types/sections";

export type PhaseCompletionStage = null | "trophy" | "words" | "chest" | "item";

export function getAdventurePhaseStartSectionIndex(
  phase: Pick<ApiAdventurePhase, "completed_sections" | "section_count" | "is_completed">,
) {
  if (phase.is_completed) return 0;
  const total = Math.max(phase.section_count ?? 1, 1);
  return Math.min(Math.max(phase.completed_sections ?? 0, 0), total - 1);
}

export function useAdventurePhaseRunner({
  phaseId,
  phaseNumber,
  keyWords = [],
  startSectionIndex = 0,
  exitAfterSection = false,
  onExit,
}: {
  phaseId: number;
  phaseNumber: number;
  keyWords?: string[];
  startSectionIndex?: number;
  exitAfterSection?: boolean;
  onExit: () => void;
}) {
  const [sections, setSections] = useState<PhaseSection[]>([]);
  const [sectionIndex, setSectionIndex] = useState(startSectionIndex);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [stage, setStage] = useState<PhaseCompletionStage>(null);
  const [earnedItems, setEarnedItems] = useState<EarnedItemData[]>([]);
  const [earnedItemIndex, setEarnedItemIndex] = useState(0);
  const [earnedChest, setEarnedChest] = useState<ApiUserChest | null>(null);
  const [serverWords, setServerWords] = useState<string[]>([]);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setStage(null);
    setSectionIndex(startSectionIndex);
    setTotalMistakes(0);
    setEarnedItems([]);
    setEarnedItemIndex(0);
    setEarnedChest(null);
    setServerWords([]);

    adventureService.getSections(phaseId)
      .then((nextSections) => {
        setSections(nextSections);
        setSectionIndex(Math.min(Math.max(startSectionIndex, 0), Math.max(nextSections.length - 1, 0)));
      })
      .catch(() => setError(STRINGS.adventure.phaseLoadError))
      .finally(() => setLoading(false));
  }, [phaseId, startSectionIndex]);

  const completeSection = useCallback(async (mistakes: number) => {
    setTotalMistakes((current) => current + mistakes);
    const nextCount = sectionIndex + 1;
    await adventureService.updateSectionProgress(phaseId, nextCount).catch(() => null);

    if (sectionIndex < sections.length - 1) {
      if (exitAfterSection) {
        onExit();
        return;
      }
      setSectionIndex((current) => current + 1);
      return;
    }

    try {
      const finalMistakes = totalMistakes + mistakes;
      const result = await adventureService.completePhase(phaseId, Math.max(0, 100 - finalMistakes * 5), { mistakes: finalMistakes });
      setServerWords(result.key_words ?? []);
      const directItems = result.earned_items?.length ? result.earned_items : result.earned_item ? [result.earned_item] : [];
      setEarnedItems(directItems);
      setEarnedItemIndex(0);
      setEarnedChest(result.earned_chest ?? null);
      try {
        const chest = await adventureService.openPhaseChest(phaseId);
        if (chest.stored_chest) setEarnedChest(chest.stored_chest);
        const chestItem = chest.earned_item;
        if (chestItem) {
          setEarnedItems((current) => [
            ...current,
            {
              slug: chestItem.slug,
              emoji: chestItem.emoji,
              name: chestItem.name,
              lore: chestItem.lore,
              rarity: chestItem.rarity,
              action: chestItem.action,
              source_character_name: chestItem.source_character_name,
              source_phase_number: chestItem.source_phase_number,
            },
          ]);
        }
      } catch {
        // Some phases do not have a chest.
      }
    } catch {
      // Keep the local completion flow available even if the reward call fails.
    }
    setStage("trophy");
  }, [exitAfterSection, onExit, phaseId, sectionIndex, sections.length, totalMistakes]);

  const wordsToShow = serverWords.length > 0 ? serverWords : keyWords;

  const nextStage = useCallback(() => {
    if (stage === "trophy") {
      if (wordsToShow.length > 0) setStage("words");
      else if (earnedChest) setStage("chest");
      else if (earnedItems.length > 0) setStage("item");
      else onExit();
      return;
    }
    if (stage === "words") {
      if (earnedChest) setStage("chest");
      else if (earnedItems.length > 0) setStage("item");
      else onExit();
      return;
    }
    if (stage === "chest") {
      if (earnedItems.length > 0) setStage("item");
      else onExit();
      return;
    }
    if (stage === "item") {
      if (earnedItemIndex < earnedItems.length - 1) {
        setEarnedItemIndex((current) => current + 1);
        return;
      }
      onExit();
    }
  }, [earnedChest, earnedItemIndex, earnedItems.length, onExit, stage, wordsToShow.length]);

  return {
    phaseNumber,
    sections,
    sectionIndex,
    currentSection: sections[sectionIndex] ?? null,
    loading,
    error,
    totalMistakes,
    stage,
    earnedItem: earnedItems[earnedItemIndex] ?? null,
    earnedItems,
    earnedItemIndex,
    earnedChest,
    wordsToShow,
    completeSection,
    nextStage,
  };
}
