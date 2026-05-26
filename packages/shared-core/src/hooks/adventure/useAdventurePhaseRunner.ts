import { useCallback, useEffect, useState } from "react";
import { STRINGS } from "../../constants/strings";
import { adventureService } from "../../services/adventureService";
import type { AdventureSectionResult, ApiAdventurePhase, ApiUserChest, EarnedItemData, HeroReward, HeroStats, MissionGradeKey } from "../../types/adventure";
import type { PhaseSection } from "../../types/sections";

export type PhaseCompletionStage = null | "trophy" | "words" | "chest" | "item";
export type AdventureHeroStatus = Pick<HeroStats, "level" | "xp" | "xp_current_level" | "xp_next_level" | "hp_current" | "hp_max" | "is_exhausted" | "next_passive_recovery_at" | "passive_recovery_amount" | "passive_recovery_hours">;
export type AdventureSectionOutcome = { heroReward: HeroReward | null; sectionResult: AdventureSectionResult | null };

function statusFromReward(reward: HeroReward): AdventureHeroStatus {
  return {
    level: reward.level,
    xp: reward.xp_total,
    xp_current_level: reward.xp_current_level,
    xp_next_level: reward.xp_next_level,
    hp_current: reward.hp_current,
    hp_max: reward.hp_max,
    is_exhausted: reward.is_exhausted,
    next_passive_recovery_at: reward.next_passive_recovery_at,
    passive_recovery_amount: reward.passive_recovery_amount,
    passive_recovery_hours: reward.passive_recovery_hours,
  };
}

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
  const [earnedChests, setEarnedChests] = useState<ApiUserChest[]>([]);
  const [heroReward, setHeroReward] = useState<HeroReward | null>(null);
  const [phaseGrade, setPhaseGrade] = useState<MissionGradeKey | null>(null);
  const [heroStatus, setHeroStatus] = useState<AdventureHeroStatus | null>(null);
  const [recordedSections, setRecordedSections] = useState<number[]>([]);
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
    setEarnedChests([]);
    setHeroReward(null);
    setPhaseGrade(null);
    setHeroStatus(null);
    setRecordedSections([]);
    setServerWords([]);

    adventureService.getHeroStats()
      .then((stats) => {
        setHeroStatus({
          level: stats.level,
          xp: stats.xp,
          xp_current_level: stats.xp_current_level,
          xp_next_level: stats.xp_next_level,
          hp_current: stats.hp_current,
          hp_max: stats.hp_max,
          is_exhausted: stats.is_exhausted,
          next_passive_recovery_at: stats.next_passive_recovery_at,
          passive_recovery_amount: stats.passive_recovery_amount,
          passive_recovery_hours: stats.passive_recovery_hours,
        });
      })
      .catch(() => {});

    adventureService.getSections(phaseId)
      .then((nextSections) => {
        setSections(nextSections);
        setSectionIndex(Math.min(Math.max(startSectionIndex, 0), Math.max(nextSections.length - 1, 0)));
      })
      .catch(() => setError(STRINGS.adventure.phaseLoadError))
      .finally(() => setLoading(false));
  }, [phaseId, startSectionIndex]);

  const applyHeroReward = useCallback((reward: HeroReward | null) => {
    if (!reward) return;
    setHeroStatus(statusFromReward(reward));
  }, []);

  const recordSectionResult = useCallback(async (mistakes: number, sectionNumber: number, sectionType: string, maxConsecutiveMistakes = 0): Promise<AdventureSectionOutcome | null> => {
    const nextCount = Math.max(sectionIndex + 1, sectionNumber);
    if (recordedSections.includes(sectionNumber)) return null;
    const result = await adventureService.updateSectionProgress(phaseId, nextCount, {
      mistakes,
      max_consecutive_mistakes: maxConsecutiveMistakes,
      section_number: sectionNumber,
      section_type: sectionType,
    }).catch(() => null);
    if (!result?.section_result?.retry_required) {
      setRecordedSections((current) => current.includes(sectionNumber) ? current : [...current, sectionNumber]);
    }
    applyHeroReward(result?.hero_reward ?? null);
    return result ? { heroReward: result.hero_reward ?? null, sectionResult: result.section_result ?? null } : null;
  }, [applyHeroReward, phaseId, recordedSections, sectionIndex]);

  const completeSection = useCallback(async (mistakes: number) => {
    setTotalMistakes((current) => current + mistakes);
    const nextCount = sectionIndex + 1;
    if (!recordedSections.includes(nextCount)) {
      await adventureService.updateSectionProgress(phaseId, nextCount).catch(() => null);
      setRecordedSections((current) => current.includes(nextCount) ? current : [...current, nextCount]);
    }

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
      const directChests = result.earned_chests?.length ? result.earned_chests : result.earned_chest ? [result.earned_chest] : [];
      setEarnedItems(directItems);
      setEarnedItemIndex(0);
      setEarnedChests(directChests);
      setEarnedChest(directChests[0] ?? null);
      setHeroReward(result.hero_reward ?? null);
      setPhaseGrade(result.phase_grade ?? null);
      applyHeroReward(result.hero_reward ?? null);
    } catch {
      // Keep the local completion flow available even if the reward call fails.
    }
    setStage("trophy");
  }, [applyHeroReward, exitAfterSection, onExit, phaseId, recordedSections, sectionIndex, sections.length, totalMistakes]);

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
    earnedChests,
    heroReward,
    phaseGrade,
    heroStatus,
    wordsToShow,
    applyHeroReward,
    completeSection,
    recordSectionResult,
    nextStage,
  };
}
