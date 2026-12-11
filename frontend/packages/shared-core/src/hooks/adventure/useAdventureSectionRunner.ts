import { useCallback, useEffect, useMemo, useState } from "react";
import { STRINGS } from "../../constants/strings";
import { adventureService } from "../../services/adventureService";
import type { AdventureSectionResult, EarnedItemData, HeroReward } from "../../types/adventure";
import type { PhaseSection, SectionStep, VoiceProfile } from "../../types/sections";

type HeroStatusInput = {
  hp_current: number;
  hp_max: number;
} | null;

export type AdventureRewardBadge = {
  id: string;
  text: string;
  emoji?: string;
  title?: string;
  isItem?: boolean;
  tier?: string;
  promoted?: boolean;
  created?: boolean;
};

export type AdventureChatEntry =
  | { id: string; kind: "scene"; text: string }
  | { id: string; kind: "narrative"; text: string }
  | { id: string; kind: "npc"; npc: string; line: string; translation?: string; isNew?: boolean; audio_url?: string; pace?: string; speech_rate?: number; voice?: VoiceProfile }
  | { id: string; kind: "situation"; context: string; prompt: string }
  | { id: string; kind: "player"; text: string; label: string }
  | { id: string; kind: "answer"; text: string; label: string; correct: boolean; correctText?: string; rewards?: AdventureRewardBadge[]; hpLoss?: number }
  | { id: string; kind: "wrong_hint"; correctText: string }
  | { id: string; kind: "pattern"; parts: Array<{ text: string; isKey: boolean }>; example: string; translation: string; note: string }
  | { id: string; kind: "reveal"; phrase: string; meaning: string; note?: string }
  | { id: string; kind: "vocab_list"; items: Array<{ target: string; native: string }> };

export type AdventureRunnerPhase = "loading" | "tap" | "choosing" | "input" | "readyComplete" | "summary";

export interface ActiveChoice {
  question: string;
  options: Array<{ id: string; text: string }>;
  shaking?: boolean;
}

export interface ActiveInput {
  prompt: string;
  answer: string;
  kind: "fill_blank" | "translate" | "write_word";
  hint?: string;
  word_id?: string;
  target?: string;
  native?: string;
}

export interface SectionSummary {
  correct: number;
  mistakes: number;
  maxConsecutiveMistakes: number;
  xp: number;
  words: Array<{ target: string; native: string }>;
  wordRewards: Array<{ word_id: string; target: string; native: string; tier: string; promoted: boolean; created: boolean }>;
  earnedItems: EarnedItemData[];
  heroReward: HeroReward | null;
  sectionResult: AdventureSectionResult | null;
  newCharacters: Array<{ slug?: string; name: string }>;
}

export interface SectionHpPreview {
  hpCurrent: number;
  hpMax: number;
  pendingLoss: number;
  projectedHp: number;
  isProjectedExhausted: boolean;
}

type PostChoiceStep = {
  reaction?: { id: string; npc: string; line: string; audio_url?: string; speech_rate?: number; voice?: VoiceProfile };
  reactionShown: boolean;
};

function normalizeSection(section: PhaseSection): SectionStep[] {
  if (section.type !== "narrativa") return section.steps;
  const fromBeats: SectionStep[] = section.beats.map((beat) => {
    if (beat.kind === "npc") return { ...beat, kind: "npc_speak" as const };
    if (beat.kind === "player") return { ...beat, kind: "player_react" as const };
    return beat;
  });
  return [...fromBeats, ...(section.exercises ?? [])];
}

function normalizeAnswer(value: string) {
  return value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function appendUniqueBy<T>(items: T[], next: T, getKey: (item: T) => string) {
  const key = getKey(next);
  return items.some((item) => getKey(item) === key) ? items : [...items, next];
}

function upsertCharacter(items: SectionSummary["newCharacters"], next: { slug?: string; name: string }) {
  const index = items.findIndex((item) => item.name === next.name);
  if (index < 0) return [...items, next];
  const copy = [...items];
  copy[index] = { ...copy[index], ...next };
  return copy;
}

function mergeHeroReward(current: HeroReward | null, next: HeroReward | null): HeroReward | null {
  if (!next) return current;
  if (!current) return next;
  return {
    ...next,
    xp_awarded: current.xp_awarded + next.xp_awarded,
    hp_delta: current.hp_delta + next.hp_delta,
    level_up: current.level_up || next.level_up,
  };
}

function isWordMasteryMilestone(result: { created?: boolean; promoted?: boolean }) {
  return Boolean(result.created || result.promoted);
}

function personalizePlayerText(text: string, firstName?: string) {
  const name = firstName?.trim();
  if (!name) return text;
  return text.replace(/\[(?:seu nome|seu nombre|your name)\]/gi, name);
}

function hashString(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededRandom(seed: number) {
  let state = seed || 1;
  return () => {
    state = Math.imul(state ^ (state >>> 15), 1 | state);
    state ^= state + Math.imul(state ^ (state >>> 7), 61 | state);
    return ((state ^ (state >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleChoiceOptions<T extends { id: string }>(options: T[], seedKey: string) {
  const shuffled = [...options];
  const random = seededRandom(hashString(seedKey));
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function estimateSectionHpLoss({
  currentHp,
  mistakes,
  maxConsecutiveMistakes,
  sectionType,
}: {
  currentHp: number;
  mistakes: number;
  maxConsecutiveMistakes: number;
  sectionType: string;
}) {
  const count = Math.max(0, mistakes);
  if (count <= 0 || currentHp <= 0) return 0;
  let perMistake = sectionType === "obstaculo" ? 6 : 4;
  if (currentHp < 20) perMistake = Math.max(2, Math.floor(perMistake / 2));
  const streakExtra = Math.max(0, Math.min(count, maxConsecutiveMistakes) - 2) * perMistake;
  return Math.min(currentHp, 20, count * perMistake + streakExtra);
}

async function resolveRewardItemFromInventory(slug?: string): Promise<EarnedItemData | null> {
  if (!slug) return null;
  const inventory = await adventureService.listInventory();
  const item = inventory.find((entry) => entry.item.slug === slug)?.item;
  if (!item) return null;
  return {
    slug: item.slug,
    emoji: item.emoji,
    name: item.name,
    lore: item.lore,
    rarity: item.rarity,
    action: item.action,
    source_character_name: item.source_character_name,
    source_phase_number: item.source_phase_number,
  };
}

export function useAdventureSectionRunner({
  section,
  sectionNumber,
  langCode,
  sourceLangCode,
  firstName,
  heroStatus,
  onComplete,
  onSectionResult,
  onHeroReward,
}: {
  section: PhaseSection;
  sectionNumber: number;
  langCode: string;
  sourceLangCode: string;
  firstName?: string;
  heroStatus?: HeroStatusInput;
  onComplete: (mistakes: number) => void;
  onSectionResult?: (mistakes: number, sectionNumber: number, sectionType: string, maxConsecutiveMistakes?: number) => Promise<{ heroReward: HeroReward | null; sectionResult: AdventureSectionResult | null } | null>;
  onHeroReward?: (reward: HeroReward | null) => void;
}) {
  const steps = useMemo(() => normalizeSection(section), [section]);
  const sectionWords = useMemo(() => {
    const vocab = steps.find((step): step is Extract<SectionStep, { kind: "vocab_list" }> => step.kind === "vocab_list");
    return vocab?.items ?? [];
  }, [steps]);

  const playerLabel = (firstName?.trim()?.charAt(0) || sourceLangCode.charAt(0) || "?").toUpperCase();
  const personalize = useCallback((text: string) => personalizePlayerText(text, firstName), [firstName]);
  const [entries, setEntries] = useState<AdventureChatEntry[]>([]);
  const [cursor, setCursor] = useState(0);
  const [phase, setPhase] = useState<AdventureRunnerPhase>("loading");
  const [activeChoice, setActiveChoice] = useState<ActiveChoice | null>(null);
  const [activeInput, setActiveInput] = useState<ActiveInput | null>(null);
  const [summary, setSummary] = useState<SectionSummary | null>(null);
  const [correct, setCorrect] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [wrongStreak, setWrongStreak] = useState(0);
  const [maxWrongStreak, setMaxWrongStreak] = useState(0);
  const [skillLevels, setSkillLevels] = useState<Record<string, number> | null>(null);
  const [wordRewards, setWordRewards] = useState<SectionSummary["wordRewards"]>([]);
  const [earnedItems, setEarnedItems] = useState<SectionSummary["earnedItems"]>([]);
  const [heroReward, setHeroReward] = useState<HeroReward | null>(null);
  const [sectionResult, setSectionResult] = useState<AdventureSectionResult | null>(null);
  const [newCharacters, setNewCharacters] = useState<SectionSummary["newCharacters"]>([]);
  const [postChoiceStep, setPostChoiceStep] = useState<PostChoiceStep | null>(null);
  const resetCurrentSection = useCallback(() => {
    setEntries([]);
    setCursor(0);
    setPhase("loading");
    setActiveChoice(null);
    setActiveInput(null);
    setSummary(null);
    setCorrect(0);
    setMistakes(0);
    setWrongStreak(0);
    setMaxWrongStreak(0);
    setWordRewards([]);
    setEarnedItems([]);
    setHeroReward(null);
    setSectionResult(null);
    setNewCharacters([]);
    setPostChoiceStep(null);
  }, []);
  const hpPreview = useMemo<SectionHpPreview | null>(() => {
    if (!heroStatus) return null;
    const pendingLoss = estimateSectionHpLoss({
      currentHp: heroStatus.hp_current,
      mistakes,
      maxConsecutiveMistakes: maxWrongStreak,
      sectionType: section.type,
    });
    const projectedHp = Math.max(0, heroStatus.hp_current - pendingLoss);
    return {
      hpCurrent: heroStatus.hp_current,
      hpMax: heroStatus.hp_max,
      pendingLoss,
      projectedHp,
      isProjectedExhausted: projectedHp <= 0,
    };
  }, [heroStatus, maxWrongStreak, mistakes, section.type]);

  const getNextMistakeHpLoss = useCallback(() => {
    if (!heroStatus) return 0;
    const currentLoss = estimateSectionHpLoss({
      currentHp: heroStatus.hp_current,
      mistakes,
      maxConsecutiveMistakes: maxWrongStreak,
      sectionType: section.type,
    });
    const nextWrongStreak = wrongStreak + 1;
    const nextMaxWrongStreak = Math.max(maxWrongStreak, nextWrongStreak);
    const nextLoss = estimateSectionHpLoss({
      currentHp: heroStatus.hp_current,
      mistakes: mistakes + 1,
      maxConsecutiveMistakes: nextMaxWrongStreak,
      sectionType: section.type,
    });
    return Math.max(0, nextLoss - currentLoss);
  }, [heroStatus, maxWrongStreak, mistakes, section.type, wrongStreak]);

  const addEntry = useCallback((entry: AdventureChatEntry) => {
    setEntries((current) => current.some((item) => item.id === entry.id) ? current : [...current, entry]);
  }, []);

  useEffect(() => {
    resetCurrentSection();
  }, [resetCurrentSection, section]);

  useEffect(() => {
    let cancelled = false;
    setSkillLevels(null);
    adventureService.listSkillMastery()
      .then((masteries) => {
        if (cancelled) return;
        setSkillLevels(Object.fromEntries(masteries.map((mastery) => [mastery.skill.slug, mastery.level])));
      })
      .catch(() => {
        if (!cancelled) setSkillLevels({});
      });
    return () => {
      cancelled = true;
    };
  }, [section]);

  useEffect(() => {
    const step = steps[cursor];
    if (!step) {
      setPhase("readyComplete");
      return;
    }

    const id = `${sectionNumber}-${cursor}`;
    let cancelled = false;
    setActiveChoice(null);
    setActiveInput(null);

    if (step.kind === "scene") {
      addEntry({ id, kind: "scene", text: step.text });
      setPhase("tap");
      return;
    }
    if (step.kind === "narrative") {
      addEntry({ id, kind: "narrative", text: step.text });
      setPhase("tap");
      return;
    }
    if (step.kind === "npc_speak") {
      if (step.is_new_npc) {
        setNewCharacters((current) => upsertCharacter(current, { name: step.npc }));
      }
      addEntry({
        id,
        kind: "npc",
        npc: step.npc,
        line: step.line,
        translation: step.translation,
        isNew: step.is_new_npc,
        audio_url: step.audio_url,
        pace: step.pace,
        speech_rate: step.speech_rate,
        voice: step.voice,
      });
      adventureService.meetCharacterByName(step.npc)
        .then((result) => {
          if (result.created) {
            setNewCharacters((current) => upsertCharacter(current, { slug: result.slug, name: step.npc }));
          }
        })
        .catch(() => {});
      setPhase("tap");
      return;
    }
    if (step.kind === "player_react") {
      addEntry({ id, kind: "player", text: personalize(step.text), label: playerLabel });
      setPhase("tap");
      return;
    }
    if (step.kind === "pattern") {
      addEntry({ id, kind: "pattern", parts: step.parts, example: step.example, translation: step.translation, note: step.note });
      setPhase("tap");
      return;
    }
    if (step.kind === "reveal") {
      addEntry({ id, kind: "reveal", phrase: step.phrase, meaning: step.meaning, note: step.note });
      setPhase("tap");
      return;
    }
    if (step.kind === "vocab_list") {
      addEntry({ id, kind: "vocab_list", items: step.items });
      setPhase("tap");
      return;
    }
    if (step.kind === "skill_check") {
      if (skillLevels === null) {
        setPhase("loading");
        return;
      }
      const level = skillLevels[step.skill] ?? 0;
      addEntry({ id, kind: "narrative", text: level >= step.min_level ? step.success : step.fallback });
      setPhase("tap");
      return;
    }
    if (step.kind === "item_moment") {
      const legacyStep = step as typeof step & { text?: string };
      const situation = legacyStep.situation ?? legacyStep.text ?? "";
      if (!legacyStep.situation || !legacyStep.npc_line || !legacyStep.on_use || !legacyStep.on_skip) {
        if (situation) addEntry({ id: `${id}-legacy-item`, kind: "narrative", text: situation });
        setPhase("tap");
        return;
      }
      addEntry({ id: `${id}-situation`, kind: "narrative", text: situation });
      addEntry({ id: `${id}-npc`, kind: "npc", npc: step.npc, line: step.npc_line, audio_url: step.npc_line_audio_url });
      setActiveChoice({
        question: STRINGS.adventure.itemMomentChecking,
        options: [{ id: "skip", text: STRINGS.adventure.itemMomentSkip }],
      });
      setPhase("choosing");
      adventureService.listInventoryByTag(step.item_tag)
        .then(({ items }) => {
          if (cancelled) return;
          const first = items[0];
          if (!first) {
            setActiveChoice({
              question: STRINGS.adventure.itemMomentNoItem,
              options: [{ id: "skip", text: STRINGS.adventure.itemMomentSkip }],
            });
            return;
          }
          const useLabel = first.item.is_degraded
            ? STRINGS.adventure.itemMomentUseDegraded(first.item.name)
            : STRINGS.adventure.itemMomentUse(first.item.name);
          setActiveChoice({
            question: "",
            options: [
              { id: "use", text: `${first.item.emoji} ${useLabel}` },
              { id: "skip", text: STRINGS.adventure.itemMomentSkip },
            ],
          });
        })
        .catch(() => {
          if (!cancelled) {
            setActiveChoice({
              question: STRINGS.adventure.itemMomentNoItem,
              options: [{ id: "skip", text: STRINGS.adventure.itemMomentSkip }],
            });
          }
        });
      return () => {
        cancelled = true;
      };
    }
    if (step.kind === "multiple_choice") {
      if (step.npc) {
        addEntry({ id: `${id}-question`, kind: "situation", context: step.npc, prompt: step.question });
      }
      const options = step.options.map((option) => ({ ...option, text: personalize(option.text) }));
      setActiveChoice({
        question: step.npc ? "" : step.question,
        options: shuffleChoiceOptions(
          options,
          `${sectionNumber}:${cursor}:${step.question}:${step.correct}:${step.options.map((option) => option.id).join(",")}`,
        ),
      });
      setPhase("choosing");
      return;
    }
    if (step.kind === "fill_blank") {
      setActiveInput({ kind: "fill_blank", prompt: step.prompt, answer: step.answer, word_id: step.word_id, target: step.target, native: step.native });
      setPhase("input");
      return;
    }
    if (step.kind === "translate") {
      setActiveInput({ kind: "translate", prompt: step.source, answer: step.answer, word_id: step.word_id, target: step.target, native: step.native });
      setPhase("input");
      return;
    }
    if (step.kind === "write_word") {
      setActiveInput({ kind: "write_word", prompt: step.prompt, answer: step.answer, hint: step.hint, word_id: step.word_id, target: step.target ?? step.answer, native: step.native ?? step.prompt });
      setPhase("input");
    }
  }, [addEntry, cursor, firstName, langCode, personalize, playerLabel, sectionNumber, skillLevels, sourceLangCode, steps]);

  const continueStep = useCallback(async () => {
    if (phase === "tap" && postChoiceStep) {
      if (postChoiceStep.reaction && !postChoiceStep.reactionShown) {
        addEntry({
          id: postChoiceStep.reaction.id,
          kind: "npc",
          npc: postChoiceStep.reaction.npc,
          line: postChoiceStep.reaction.line,
          audio_url: postChoiceStep.reaction.audio_url,
          speech_rate: postChoiceStep.reaction.speech_rate,
          voice: postChoiceStep.reaction.voice,
        });
        setPostChoiceStep({ ...postChoiceStep, reactionShown: true });
        return;
      }
      setPostChoiceStep(null);
      setCursor((current) => current + 1);
      return;
    }

    if (phase === "readyComplete") {
      setPhase("loading");
      const sectionOutcome = await (onSectionResult?.(mistakes, sectionNumber, section.type, maxWrongStreak) ?? Promise.resolve(null));
      const sectionHeroReward = sectionOutcome?.heroReward ?? null;
      const finalSectionResult = sectionOutcome?.sectionResult ?? sectionResult;
      if (sectionOutcome?.sectionResult) setSectionResult(sectionOutcome.sectionResult);
      const finalHeroReward = mergeHeroReward(heroReward, sectionHeroReward);
      if (finalHeroReward) onHeroReward?.(finalHeroReward);
      if (sectionHeroReward) setHeroReward(finalHeroReward);
      const nextSummary = {
        correct,
        mistakes,
        maxConsecutiveMistakes: maxWrongStreak,
        xp: finalHeroReward?.xp_awarded ?? 0,
        words: sectionWords,
        wordRewards,
        earnedItems,
        heroReward: finalHeroReward,
        sectionResult: finalSectionResult,
        newCharacters,
      };
      setSummary(nextSummary);
      setPhase("summary");
      return;
    }
    if (phase !== "tap") return;
    setCursor((current) => current + 1);
  }, [addEntry, correct, earnedItems, heroReward, maxWrongStreak, mistakes, newCharacters, onHeroReward, onSectionResult, phase, postChoiceStep, section.type, sectionNumber, sectionResult, sectionWords, wordRewards]);

  const choose = useCallback(async (choiceId: string) => {
    const step = steps[cursor];
    const id = `${sectionNumber}-${cursor}`;

    if (step?.kind === "item_moment") {
      const wantsUse = choiceId === "use";
      let used = false;
      let usedItemName = step.item_tag;
      let usedItemEmoji: string | undefined;
      if (wantsUse) {
        try {
          const result = await adventureService.useByTag(step.item_tag);
          usedItemName = result.used_item.name;
          usedItemEmoji = result.used_item.emoji;
          if (result.hero_reward) {
            setHeroReward((current) => mergeHeroReward(current, result.hero_reward));
            onHeroReward?.(result.hero_reward);
          }
          used = true;
        } catch {
          used = false;
        }
      }
      addEntry({
        id: `${id}-item-answer`,
        kind: "answer",
        text: used
          ? STRINGS.adventure.itemMomentUsed(usedItemName)
          : wantsUse ? STRINGS.adventure.itemMomentNoItem : STRINGS.adventure.itemMomentSkipped,
        label: playerLabel,
        correct: true,
        rewards: used ? [{ id: `${id}-item-reward`, text: STRINGS.adventure.itemMomentUsed(usedItemName), emoji: usedItemEmoji, title: usedItemName, isItem: true }] : undefined,
      });
      if (used) {
        addEntry({ id: `${id}-item-${choiceId}`, kind: "narrative", text: step.on_use.narrative });
      } else {
        addEntry({
          id: `${id}-item-${choiceId}`,
          kind: "npc",
          npc: step.npc,
          line: step.on_skip.npc_reaction,
          audio_url: step.on_skip.npc_reaction_audio_url,
        });
      }
      if (used) {
        addEntry({ id: `${id}-item-react`, kind: "npc", npc: step.npc, line: step.on_use.npc_reaction, audio_url: step.on_use.npc_reaction_audio_url });
      }
      setCursor((current) => current + 1);
      setActiveChoice(null);
      setPhase("tap");
      return;
    }

    if (step?.kind !== "multiple_choice") return;
    const isCorrect = choiceId === step.correct;
    const chosenText = personalize(step.options.find((option) => option.id === choiceId)?.text ?? choiceId);
    const correctText = personalize(step.options.find((option) => option.id === step.correct)?.text ?? step.correct);
    const rewards: AdventureRewardBadge[] = [];
    if (isCorrect) {
      setCorrect((value) => value + 1);
      setWrongStreak(0);
    } else {
      setMistakes((value) => value + 1);
      setWrongStreak((current) => {
        const next = current + 1;
        setMaxWrongStreak((maxCurrent) => Math.max(maxCurrent, next));
        return next;
      });
    }
    if (!isCorrect && section.type === "obstaculo") {
      setActiveChoice((current) => current ? { ...current, shaking: true } : current);
      setTimeout(() => {
        setActiveChoice((current) => current ? { ...current, shaking: false } : current);
      }, 550);
      return;
    }
    if (step.word_id) {
      try {
        const result = await adventureService.recordWordAnswer({
          word_id: step.word_id,
          correct: isCorrect,
          target: step.target,
          native: step.native,
          lang_code: langCode.toLowerCase(),
          reward_item_slug: step.reward_item_slug,
        });
        if (isCorrect) {
          if (result.hero_reward) {
            setHeroReward((current) => mergeHeroReward(current, result.hero_reward));
            onHeroReward?.(result.hero_reward);
          }
          if (isWordMasteryMilestone(result)) {
            rewards.push({
              id: `${id}-word`,
              text: result.target,
              tier: result.tier,
              promoted: result.promoted,
              created: result.created,
            });
            setWordRewards((current) => appendUniqueBy(current, result, (word) => word.word_id));
          }
        }
        let earnedItem: EarnedItemData | null = result.earned_item;
        if (isCorrect && !earnedItem && step.reward_item_slug) {
          earnedItem = await resolveRewardItemFromInventory(step.reward_item_slug);
        }
        if (earnedItem) {
          rewards.push({
            id: `${id}-item`,
            text: STRINGS.adventure.earnedItem,
            emoji: earnedItem.emoji,
            title: earnedItem.name,
            isItem: true,
          });
          setEarnedItems((current) => appendUniqueBy(current, earnedItem, (item) => item.slug ?? item.name));
        }
      } catch {
        // Word recording should not block the local story flow.
      }
    }
    addEntry({ id: `${id}-answer`, kind: "answer", text: chosenText, label: playerLabel, correct: isCorrect, correctText, rewards, hpLoss: isCorrect ? undefined : getNextMistakeHpLoss() });
    if (!isCorrect) addEntry({ id: `${id}-hint`, kind: "wrong_hint", correctText });
    setActiveChoice(null);
    setPostChoiceStep({
      reaction: step.npc_reaction
        ? { id: `${id}-reaction`, npc: step.npc ?? "", line: step.npc_reaction, audio_url: step.npc_reaction_audio_url, speech_rate: step.speech_rate, voice: step.voice }
        : undefined,
      reactionShown: false,
    });
    setPhase("tap");
  }, [addEntry, cursor, getNextMistakeHpLoss, langCode, onHeroReward, personalize, playerLabel, sectionNumber, steps]);

  const submitInput = useCallback(async (value: string) => {
    if (!activeInput) return;
    const id = `${sectionNumber}-${cursor}`;
    const isCorrect = normalizeAnswer(value) === normalizeAnswer(activeInput.answer);
    const rewards: AdventureRewardBadge[] = [];
    if (activeInput.word_id) {
      try {
        const result = await adventureService.recordWordAnswer({
          word_id: activeInput.word_id,
          correct: isCorrect,
          target: activeInput.target ?? activeInput.answer,
          native: activeInput.native ?? activeInput.prompt,
          lang_code: langCode.toLowerCase(),
        });
        if (isCorrect) {
          if (result.hero_reward) {
            setHeroReward((current) => mergeHeroReward(current, result.hero_reward));
            onHeroReward?.(result.hero_reward);
          }
          if (isWordMasteryMilestone(result)) {
            rewards.push({
              id: `${id}-input-word`,
              text: result.target,
              tier: result.tier,
              promoted: result.promoted,
              created: result.created,
            });
            setWordRewards((current) => appendUniqueBy(current, result, (word) => word.word_id));
          }
        }
        const earnedItem = result.earned_item;
        if (earnedItem) {
          rewards.push({
            id: `${id}-input-item`,
            text: STRINGS.adventure.earnedItem,
            emoji: earnedItem.emoji,
            title: earnedItem.name,
            isItem: true,
          });
          setEarnedItems((current) => appendUniqueBy(current, earnedItem, (item) => item.slug ?? item.name));
        }
      } catch {
        // Word recording should not block the local story flow.
      }
    }
    addEntry({
      id: `${id}-input`,
      kind: "answer",
      text: value,
      label: playerLabel,
      correct: isCorrect,
      correctText: activeInput.answer,
      rewards,
      hpLoss: isCorrect ? undefined : getNextMistakeHpLoss(),
    });
    if (!isCorrect) addEntry({ id: `${id}-input-hint`, kind: "wrong_hint", correctText: activeInput.answer });
    if (isCorrect) {
      setCorrect((current) => current + 1);
      setWrongStreak(0);
    } else {
      setMistakes((current) => current + 1);
      setWrongStreak((current) => {
        const next = current + 1;
        setMaxWrongStreak((maxCurrent) => Math.max(maxCurrent, next));
        return next;
      });
    }
    setActiveInput(null);
    setPhase("tap");
    setCursor((current) => current + 1);
  }, [activeInput, addEntry, cursor, getNextMistakeHpLoss, langCode, onHeroReward, playerLabel, sectionNumber]);

  const completeSummary = useCallback(() => {
    if (summary?.sectionResult?.retry_required) {
      resetCurrentSection();
      return;
    }
    onComplete(mistakes);
  }, [mistakes, onComplete, resetCurrentSection, summary?.sectionResult?.retry_required]);

  const devAutoComplete = useCallback(() => {
    setCorrect(steps.length);
    setMistakes(0);
    setWrongStreak(0);
    setMaxWrongStreak(0);
    setPhase("readyComplete");
    setActiveChoice(null);
    setActiveInput(null);

    const completedEntries: AdventureChatEntry[] = [];
    steps.forEach((step, idx) => {
      const id = `${sectionNumber}-${idx}`;
      if (step.kind === "scene") {
        completedEntries.push({ id, kind: "scene", text: step.text });
      } else if (step.kind === "narrative") {
        completedEntries.push({ id, kind: "narrative", text: step.text });
      } else if (step.kind === "npc_speak") {
        completedEntries.push({
          id,
          kind: "npc",
          npc: step.npc,
          line: step.line,
          translation: step.translation,
        });
      } else if (step.kind === "player_react") {
        completedEntries.push({ id, kind: "player", text: personalize(step.text), label: playerLabel });
      } else if (step.kind === "pattern") {
        completedEntries.push({ id, kind: "pattern", parts: step.parts, example: step.example, translation: step.translation, note: step.note });
      } else if (step.kind === "reveal") {
        completedEntries.push({ id, kind: "reveal", phrase: step.phrase, meaning: step.meaning, note: step.note });
      } else if (step.kind === "vocab_list") {
        completedEntries.push({ id, kind: "vocab_list", items: step.items });
      } else if (step.kind === "skill_check") {
        completedEntries.push({ id, kind: "narrative", text: step.success });
      } else if (step.kind === "item_moment") {
        const legacyStep = step as typeof step & { text?: string };
        const situation = legacyStep.situation ?? legacyStep.text ?? "";
        if (situation) completedEntries.push({ id: `${id}-situation`, kind: "narrative", text: situation });
        if (legacyStep.npc_line) {
          completedEntries.push({ id: `${id}-npc`, kind: "npc", npc: step.npc, line: legacyStep.npc_line });
          completedEntries.push({ id: `${id}-item-answer`, kind: "answer", text: STRINGS.adventure.itemMomentSkipped, label: playerLabel, correct: true });
        }
      } else if (step.kind === "multiple_choice") {
        const correctOpt = step.options.find((o) => o.id === step.correct)?.text ?? "";
        completedEntries.push({ id: `${id}-answer`, kind: "answer", text: personalize(correctOpt), label: playerLabel, correct: true });
      } else if (step.kind === "fill_blank") {
        completedEntries.push({ id: `${id}-input`, kind: "answer", text: step.answer, label: playerLabel, correct: true });
      } else if (step.kind === "translate") {
        completedEntries.push({ id: `${id}-input`, kind: "answer", text: step.answer, label: playerLabel, correct: true });
      } else if (step.kind === "write_word") {
        completedEntries.push({ id: `${id}-input`, kind: "answer", text: step.answer, label: playerLabel, correct: true });
      }
    });

    setEntries(completedEntries);
    setCursor(steps.length);
  }, [steps, sectionNumber, playerLabel, personalize]);

  return {
    entries,
    phase,
    activeChoice,
    activeInput,
    summary,
    hpPreview,
    recap: section.recap,
    continueStep,
    choose,
    submitInput,
    completeSummary,
    devAutoComplete,
  };
}
