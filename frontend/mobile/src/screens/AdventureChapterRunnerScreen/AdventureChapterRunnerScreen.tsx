import { router, useLocalSearchParams, type Href } from "expo-router";
import { Feather } from "@expo/vector-icons";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View, type DimensionValue } from "react-native";
import {
  type AdventureHeroStatus,
  type AdventureSectionOutcome,
  getAdventurePhaseStartSectionIndex,
  useAdventureChapters,
  useAdventurePhaseRunner,
  useAdventureSectionRunner,
} from "@linguaflow/shared-core/hooks/adventure";
import type { AdventureChatEntry } from "@linguaflow/shared-core/hooks/adventure";
import { STRINGS, adventureService, getCharacterAvatar, getMissionGradeTheme, useActiveGoal, type AdventureSectionResult, type ApiAdventureCharacter, type HeroReward, type MissionGradeKey, type PhaseSection } from "@linguaflow/shared-core";
import { AdventureCharacterModal } from "@/src/components/modals";
import { CharacterAvatar } from "@/src/components/shared";
import { createStyles } from "./AdventureChapterRunnerScreen.styles";

const TEXT_SEPARATOR = " - ";
const CONTINUE_MARK = ">";

function splitSceneText(text: string) {
  const normalized = text.replace(/\s+(?:\u00B7|\u00C2\u00B7|\u00C3\u201A\u00C2\u00B7)\s+/g, " | ");
  const parts = normalized.split(" | ");
  return {
    location: parts[0] ?? text,
    time: parts[1],
    episode: parts[2],
  };
}

function formatSceneContext(text: string, options?: { compactOnly?: boolean }) {
  const scene = splitSceneText(text);
  const hasStructuredParts = Boolean(scene.time || scene.episode);
  if (options?.compactOnly && !hasStructuredParts && scene.location.length > 72) {
    return null;
  }
  return [scene.episode, scene.time].filter(Boolean).join(" · ") || scene.time || scene.episode || scene.location;
}

function getSectionRecap(section: PhaseSection) {
  if (section.recap) return section.recap;
  const entries = section.type === "narrativa" ? section.beats : section.steps;
  const opening = entries.find((entry) => entry.kind === "scene" || entry.kind === "narrative");
  if (!opening || !("text" in opening)) return null;
  return {
    story: opening.text,
    characters: [],
  };
}

function formatRecoveryLabel(value?: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function wordRewardStatus(word: { tier?: string; promoted?: boolean; created?: boolean }) {
  if (!word.tier) return "";
  return word.tier.charAt(0).toUpperCase() + word.tier.slice(1).toLowerCase();
}

export function AdventureChapterRunnerScreen({ phaseId }: { phaseId: number }) {
  const params = useLocalSearchParams<{ phase?: string; lang?: string; source?: string; name?: string; section?: string; words?: string }>();
  const { goal, isLoading: goalLoading } = useActiveGoal();
  const langCode = params.lang ?? goal?.target_language?.code ?? "ES";
  const sourceLangCode = params.source ?? goal?.source_language?.code ?? "PT";
  const firstName = params.name ?? "";
  const { chapters } = useAdventureChapters(langCode);
  const phaseMeta = chapters.flatMap((chapter) => chapter.phases).find((phase) => phase.id === phaseId);
  const phaseNumber = Number(params.phase ?? phaseMeta?.number ?? "1");
  const startSectionIndex = params.section === undefined
    ? (phaseMeta ? getAdventurePhaseStartSectionIndex(phaseMeta) : 0)
    : Math.max(0, Number(params.section) || 0);
  const queryWords = (params.words ?? "").split(",").map((word) => word.trim()).filter(Boolean);
  const keyWords = queryWords.length > 0 ? queryWords : phaseMeta?.key_words ?? [];

  const runner = useAdventurePhaseRunner({
    phaseId,
    phaseNumber,
    keyWords,
    startSectionIndex,
    exitAfterSection: true,
    onExit: () => router.replace("/adventure/map" as Href),
  });

  const styles = useMemo(() => createStyles(langCode), [langCode]);

  if (goalLoading && !goal && !params.lang) return <State message={STRINGS.adventure.phaseLoading} styles={styles} />;
  if (runner.loading) return <State message={STRINGS.adventure.phaseLoading} styles={styles} />;
  if (runner.error) return <State message={runner.error} styles={styles} />;
  if (runner.stage) {
    return (
      <CompletionStage
        stage={runner.stage}
        phaseNumber={runner.phaseNumber}
        words={runner.wordsToShow}
        earnedItem={runner.earnedItem}
        earnedItemsCount={runner.earnedItems.length}
        earnedItemIndex={runner.earnedItemIndex}
        earnedChest={runner.earnedChest}
        earnedChestsCount={runner.earnedChests.length}
        heroReward={runner.heroReward}
        phaseGrade={runner.phaseGrade}
        onNext={runner.nextStage}
        styles={styles}
      />
    );
  }
  if (!runner.currentSection) return <State message={STRINGS.adventure.phaseEmptySections} styles={styles} />;

  return (
    <SectionRunner
      section={runner.currentSection}
      sectionNumber={runner.sectionIndex + 1}
      totalSections={runner.sections.length}
      heroStatus={runner.heroStatus}
      langCode={langCode}
      sourceLangCode={sourceLangCode}
      firstName={firstName}
      onBack={() => router.replace("/adventure/map" as Href)}
      onComplete={runner.completeSection}
      onHeroReward={runner.applyHeroReward}
      onSectionResult={runner.recordSectionResult}
      styles={styles}
    />
  );
}

function SectionRunner({
  section,
  sectionNumber,
  totalSections,
  heroStatus,
  langCode,
  sourceLangCode,
  firstName,
  onBack,
  onComplete,
  onHeroReward,
  onSectionResult,
  styles,
}: {
  section: PhaseSection;
  sectionNumber: number;
  totalSections: number;
  heroStatus: AdventureHeroStatus | null;
  langCode: string;
  sourceLangCode: string;
  firstName: string;
  onBack: () => void;
  onComplete: (mistakes: number) => void;
  onHeroReward: (reward: HeroReward | null) => void;
  onSectionResult: (mistakes: number, sectionNumber: number, sectionType: string, maxConsecutiveMistakes?: number) => Promise<AdventureSectionOutcome | null>;
  styles: ReturnType<typeof createStyles>;
}) {
  const [input, setInput] = useState("");
  const [recapOpen, setRecapOpen] = useState(false);
  const [characters, setCharacters] = useState<ApiAdventureCharacter[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<ApiAdventureCharacter | null>(null);
  const runner = useAdventureSectionRunner({ section, sectionNumber, langCode, sourceLangCode, firstName, heroStatus, onComplete, onHeroReward, onSectionResult });
  const recap = getSectionRecap(section);
  const latestEntry = runner.entries[runner.entries.length - 1];
  const sceneEntry = runner.phase === "tap" && latestEntry?.kind === "scene" ? latestEntry : null;
  const currentSceneContext = (() => {
    const scene = [...runner.entries].reverse().find((entry) => entry.kind === "scene");
    return scene?.kind === "scene" ? formatSceneContext(scene.text, { compactOnly: true }) : null;
  })();

  function submitInput() {
    runner.submitInput(input);
    setInput("");
  }

  function openCharacter(name: string) {
    setSelectedCharacter(resolveCharacter(name, characters, langCode));
  }

  useEffect(() => {
    let cancelled = false;
    adventureService.listCharacters()
      .then((items) => {
        if (!cancelled) setCharacters(items);
      })
      .catch(() => {
        if (!cancelled) setCharacters([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (runner.phase === "summary" && runner.summary) {
    const isExhausted = Boolean(runner.summary.heroReward?.is_exhausted || (runner.summary.heroReward?.hp_current ?? 1) <= 0);
    const retryRequired = Boolean(runner.summary.sectionResult?.retry_required);
    const recoveryLabel = formatRecoveryLabel(runner.summary.heroReward?.next_passive_recovery_at);
    const summaryWords = runner.summary.wordRewards.length > 0
      ? runner.summary.wordRewards
      : runner.summary.words.map((word) => ({ ...word, word_id: word.target, tier: "", promoted: false, created: true }));

    const grade = runner.summary.sectionResult?.grade;
    const gradeTheme = grade ? getMissionGradeTheme(grade) : null;
    const gradeCheckStyle = gradeTheme ? {
      backgroundColor: gradeTheme.soft,
      borderColor: gradeTheme.border,
      borderWidth: 2,
    } : null;
    const gradeTextStyle = gradeTheme ? {
      color: gradeTheme.text,
    } : null;

    return (
      <View style={styles.container}>
        <View style={styles.summaryOverlay}>
          <ScrollView style={styles.summaryScroll} contentContainerStyle={styles.summaryScrollContent}>
            <View style={styles.summaryHero}>
              <View style={[styles.summaryCheck, gradeCheckStyle]}>
                {grade ? (
                  <Text style={[styles.summaryCheckText, gradeTextStyle, { fontSize: 32, fontWeight: "bold" }]}>{grade}</Text>
                ) : (
                  <Feather name="check" size={34} style={styles.summaryCheckText} />
                )}
              </View>
              <Text style={styles.meta}>{STRINGS.adventure.sectionLabel(sectionNumber, totalSections)}</Text>
              <Text style={styles.completeTitle}>{retryRequired ? STRINGS.adventure.sectionRetryShort : STRINGS.adventure.sectionCompleteShort}</Text>
              {retryRequired ? <Text style={styles.summaryRetryDetail}>{STRINGS.adventure.sectionRetryDetail}</Text> : null}
              
              {runner.summary.sectionResult ? (
                <View style={styles.scorePercentageBadge}>
                  <Text style={styles.scorePercentageText}>
                    {STRINGS.adventure.scoreLabel(runner.summary.sectionResult.score)}
                  </Text>
                </View>
              ) : null}

              <Text style={styles.meta}>
                {STRINGS.adventure.correctCount(runner.summary.correct)}
                {TEXT_SEPARATOR}
                {STRINGS.adventure.mistakesCount(runner.summary.mistakes)}
                {TEXT_SEPARATOR}
                {runner.summary.xp} XP
              </Text>
            </View>

            {runner.summary.heroReward ? <HeroRewardCard reward={runner.summary.heroReward} styles={styles} /> : null}

            {isExhausted && runner.summary.heroReward ? (
              <View style={styles.exhaustedPanel}>
                <Text style={styles.exhaustedTitle}>{STRINGS.adventure.heroExhaustedTitle}</Text>
                <Text style={styles.exhaustedText}>{STRINGS.adventure.heroExhaustedDetail(runner.summary.heroReward.passive_recovery_amount, runner.summary.heroReward.passive_recovery_hours)}</Text>
                {recoveryLabel ? <Text style={styles.exhaustedMeta}>{STRINGS.adventure.heroNextRecovery(recoveryLabel)}</Text> : null}
              </View>
            ) : null}

            {runner.summary.newCharacters.length > 0 ? (
              <SummaryRewardBlock title={STRINGS.adventure.charactersFoundLabel} styles={styles}>
                {runner.summary.newCharacters.map((character) => {
                  const avatar = getCharacterAvatar(character.name);
                  return (
                    <Pressable style={styles.summaryCharacterCard} key={character.name} onPress={() => openCharacter(character.name)}>
                      <CharacterAvatar emoji="" langCode={langCode} name={character.name} size={40} slug={character.slug ?? avatar?.slug} />
                      <Text style={styles.summaryCardTitle}>{character.name}</Text>
                    </Pressable>
                  );
                })}
              </SummaryRewardBlock>
            ) : null}

            {summaryWords.length > 0 ? (
              <SummaryRewardBlock title={STRINGS.adventure.wordsUnlockedLabel} styles={styles}>
                {summaryWords.map((word) => (
                  <View style={styles.summaryWordCard} key={word.word_id}>
                    <Text style={styles.summaryWordGain}>+1</Text>
                    <View style={styles.summaryCardBody}>
                      <Text style={styles.summaryCardTitle}>{word.target}</Text>
                      <Text style={styles.summaryCardMeta}>{word.native}</Text>
                    </View>
                    {word.tier ? (
                      <View style={styles.summaryTier}>
                        {word.promoted ? <Feather name="arrow-up" size={11} style={styles.summaryTierIcon} /> : null}
                        <Text style={styles.summaryTierText}>{wordRewardStatus(word)}</Text>
                      </View>
                    ) : null}
                  </View>
                ))}
              </SummaryRewardBlock>
            ) : null}

            {runner.summary.earnedItems.length > 0 ? (
              <SummaryRewardBlock title={STRINGS.adventure.earnedItem} styles={styles}>
                {runner.summary.earnedItems.map((item) => (
                  <View style={styles.summaryItemCard} key={item.slug ?? item.name}>
                    <Text style={styles.summaryItemEmoji}>{item.emoji}</Text>
                    <View style={styles.summaryCardBody}>
                      <Text style={styles.summaryCardTitle}>{item.name}</Text>
                      <Text style={styles.summaryCardMeta}>{formatItemRarity(item.rarity)}</Text>
                    </View>
                  </View>
                ))}
              </SummaryRewardBlock>
            ) : null}
          </ScrollView>
          <View style={styles.summaryFooter}>
            {isExhausted ? (
              <>
                <Pressable style={styles.primaryButton} onPress={() => router.replace("/adventure/inventory" as Href)}><Text style={styles.primaryText}>{STRINGS.adventure.heroOpenInventory}</Text></Pressable>
                <Pressable style={styles.secondaryButton} onPress={onBack}><Text style={styles.secondaryText}>{STRINGS.adventure.heroExitSection}</Text></Pressable>
              </>
            ) : (
              <Pressable style={styles.primaryButton} onPress={runner.completeSummary}><Text style={styles.primaryText}>{retryRequired ? STRINGS.actions.retry : STRINGS.actions.continue}</Text></Pressable>
            )}
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topbar}>
        <Pressable accessibilityLabel={STRINGS.actions.back} style={styles.backButton} onPress={onBack}><Feather name="chevron-left" size={18} style={styles.backText} /></Pressable>
        <View style={styles.headerCenter}>
          {currentSceneContext ? <Text style={styles.sectionLabel}>{currentSceneContext}</Text> : null}
          {heroStatus ? <HeroStatusHud preview={runner.hpPreview} status={heroStatus} styles={styles} /> : null}
        </View>
        <View style={styles.headerActions}>
          {__DEV__ && (
            <Pressable 
              style={[styles.recapButton, { borderColor: "#fbbf24", borderWidth: 1 }]} 
              onPress={runner.devAutoComplete}
            >
              <Text style={{ color: "#fbbf24", fontSize: 10, fontWeight: "bold" }}>✨ Dev</Text>
            </Pressable>
          )}
          {recap ? (
            <Pressable accessibilityLabel={STRINGS.adventure.recapButton} style={styles.recapButton} onPress={() => setRecapOpen(true)}>
              <Feather name="clock" size={15} style={styles.recapButtonIcon} />
              <Text style={styles.recapButtonText}>{STRINGS.adventure.recapButton}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <ScrollView style={styles.chat} contentContainerStyle={styles.chatContent}>
        {runner.entries.map((entry) => (
          <ChatEntryView
            entry={entry}
            key={entry.id}
            langCode={langCode}
            onCharacterOpen={openCharacter}
            styles={styles}
          />
        ))}
        {runner.phase === "summary" && runner.summary ? (
          <View style={styles.summary}>
            <Text style={styles.completeTitle}>{STRINGS.adventure.completeSection}</Text>
            <Text style={styles.meta}>{STRINGS.adventure.correctCount(runner.summary.correct)}{TEXT_SEPARATOR}{STRINGS.adventure.mistakesCount(runner.summary.mistakes)}{TEXT_SEPARATOR}{runner.summary.xp} XP</Text>
            <Pressable style={styles.primaryButton} onPress={runner.completeSummary}><Text style={styles.primaryText}>{STRINGS.actions.continue}</Text></Pressable>
          </View>
        ) : null}
      </ScrollView>

      {runner.phase === "choosing" && runner.activeChoice ? (
        <View style={styles.footer}>
          {runner.activeChoice.question ? <Text style={styles.footerPrompt}>{runner.activeChoice.question}</Text> : null}
          {runner.activeChoice.options.map((option) => (
            <Pressable style={[styles.choice, runner.activeChoice?.shaking ? styles.choiceShaking : null]} key={option.id} onPress={() => runner.choose(option.id)}>
              <Text style={styles.choiceText}>{option.text}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}

      {runner.phase === "input" && runner.activeInput ? (
        <View style={styles.footer}>
          <Text style={styles.footerPrompt}>{runner.activeInput.prompt}</Text>
          <View style={styles.inputRow}>
            <TextInput style={styles.input} value={input} onChangeText={setInput} autoCapitalize="none" />
            <Pressable style={styles.inputButton} onPress={submitInput}><Text style={styles.primaryText}>{STRINGS.adventure.answer}</Text></Pressable>
          </View>
        </View>
      ) : null}

      {(!sceneEntry && runner.phase !== "loading" && runner.phase !== "choosing" && runner.phase !== "input" && runner.phase !== "summary") ? (
        <View style={styles.footer}>
          <Pressable
            style={[
              styles.primaryButton,
              (runner.phase !== "tap" && runner.phase !== "readyComplete") ? styles.primaryButtonDisabled : null
            ]}
            onPress={(runner.phase === "tap" || runner.phase === "readyComplete") ? runner.continueStep : undefined}
            disabled={runner.phase !== "tap" && runner.phase !== "readyComplete"}
          >
            <Text
              style={[
                styles.primaryText,
                (runner.phase !== "tap" && runner.phase !== "readyComplete") ? styles.primaryTextDisabled : null
              ]}
            >
              {runner.phase === "readyComplete" ? STRINGS.adventure.finish : STRINGS.actions.continue}
            </Text>
          </Pressable>
        </View>
      ) : null}
      {sceneEntry ? <SceneOverlay text={sceneEntry.text} onContinue={runner.continueStep} styles={styles} /> : null}
      {recapOpen && recap ? (
        <View style={styles.recapOverlay}>
          <ScrollView style={styles.recapContent}>
            <Text style={styles.recapTitle}>{STRINGS.adventure.recapTitle}</Text>
            <Text style={styles.recapText}>{recap.story}</Text>
            {recap.now ? <Text style={styles.recapNow}>{recap.now}</Text> : null}
            {recap.characters?.length ? (
              <View style={styles.recapCharacters}>
                {recap.characters.map((name) => {
                  const avatar = getCharacterAvatar(name);
                  return (
                    <Pressable style={styles.recapCharacter} key={name} onPress={() => openCharacter(name)}>
                      <CharacterAvatar emoji="" langCode={langCode} name={name} size={34} slug={avatar?.slug} />
                      <Text style={styles.recapCharacterText}>{name}</Text>
                    </Pressable>
                  );
                })}
              </View>
            ) : null}
          </ScrollView>
          <Pressable style={styles.primaryButton} onPress={() => setRecapOpen(false)}>
            <Text style={styles.primaryText}>{STRINGS.adventure.recapClose}</Text>
          </Pressable>
        </View>
      ) : null}
      <AdventureCharacterModal
        character={selectedCharacter}
        langCode={langCode}
        onClose={() => setSelectedCharacter(null)}
      />
      {runner.hpPreview?.isProjectedExhausted ? (
        <View style={styles.exhaustedSheetBackdrop}>
          <View style={styles.exhaustedSheet}>
            <Text style={styles.exhaustedTitle}>{STRINGS.adventure.heroExhaustedTitle}</Text>
            <Text style={styles.exhaustedText}>
              {heroStatus ? STRINGS.adventure.heroExhaustedDetail(heroStatus.passive_recovery_amount, heroStatus.passive_recovery_hours) : STRINGS.adventure.heroHpLost}
            </Text>
            {heroStatus?.next_passive_recovery_at ? (
              <Text style={styles.exhaustedMeta}>{STRINGS.adventure.heroNextRecovery(formatRecoveryLabel(heroStatus.next_passive_recovery_at))}</Text>
            ) : null}
            <Pressable style={styles.primaryButton} onPress={() => router.replace("/adventure/inventory" as Href)}><Text style={styles.primaryText}>{STRINGS.adventure.heroOpenInventory}</Text></Pressable>
            <Pressable style={styles.secondaryButton} onPress={onBack}><Text style={styles.secondaryText}>{STRINGS.adventure.heroExitSection}</Text></Pressable>
          </View>
        </View>
      ) : null}
    </View>
  );
}

function SummaryRewardBlock({
  title,
  children,
  styles,
}: {
  title: string;
  children: ReactNode;
  styles: ReturnType<typeof createStyles>;
}) {
  return (
    <View style={styles.summaryBlock}>
      <Text style={styles.summaryBlockTitle}>{title}</Text>
      {children}
    </View>
  );
}

function HeroStatusHud({
  preview,
  status,
  styles,
}: {
  preview: ReturnType<typeof useAdventureSectionRunner>["hpPreview"];
  status: AdventureHeroStatus;
  styles: ReturnType<typeof createStyles>;
}) {
  const hpCurrent = preview?.projectedHp ?? status.hp_current;
  const hpPct: DimensionValue = `${Math.min(100, Math.max(0, Math.round((hpCurrent / Math.max(1, status.hp_max)) * 100)))}%`;
  return (
    <View style={[styles.heroHud, preview?.isProjectedExhausted ? styles.heroHudDanger : null]}>
      <Text style={styles.heroHudValue}>{STRINGS.adventure.heroXpProgress(hpCurrent, status.hp_max)} HP</Text>
      <View style={styles.heroHudTrack}><View style={[styles.heroHudFill, { width: hpPct }]} /></View>
      {preview && preview.pendingLoss > 0 ? <Text style={styles.heroHudLoss}>-{preview.pendingLoss} HP</Text> : null}
    </View>
  );
}

function HeroRewardCard({
  reward,
  styles,
}: {
  reward: HeroReward;
  styles: ReturnType<typeof createStyles>;
}) {
  const xpCurrent = Math.max(0, reward.xp_total - reward.xp_current_level);
  const xpTotal = reward.xp_next_level ? Math.max(1, reward.xp_next_level - reward.xp_current_level) : Math.max(1, reward.xp_total);
  const xpPct: DimensionValue = `${Math.min(100, Math.max(0, Math.round((xpCurrent / xpTotal) * 100)))}%`;
  const hpPct: DimensionValue = `${Math.min(100, Math.max(0, Math.round((reward.hp_current / Math.max(1, reward.hp_max)) * 100)))}%`;
  const rewardTitle = reward.level_up
    ? STRINGS.adventure.heroLevelUp
    : reward.hp_delta < 0
      ? STRINGS.adventure.heroHpLost
      : reward.hp_delta > 0
        ? STRINGS.adventure.heroHpRecovered
        : STRINGS.adventure.heroStrengthened;
  const rewardValue = reward.hp_delta !== 0
    ? `${reward.hp_delta > 0 ? "+" : ""}${reward.hp_delta} ${STRINGS.adventure.heroHp}`
    : `+${reward.xp_awarded} ${STRINGS.adventure.heroXp}`;

  return (
    <View style={[styles.heroRewardCard, reward.level_up ? styles.heroRewardLevelUp : null]}>
      <View style={styles.heroRewardBadge}><Feather name="award" size={22} style={styles.heroRewardBadgeIcon} /></View>
      <View style={styles.heroRewardBody}>
        <View style={styles.heroRewardTopline}>
          <Text style={styles.heroRewardTitle}>{rewardTitle}</Text>
          <Text style={styles.heroRewardXp}>{rewardValue}</Text>
        </View>
        <View style={styles.heroRewardBars}>
          <View>
            <View style={styles.heroRewardBarMeta}>
              <Text style={styles.heroRewardBarLabel}>{STRINGS.adventure.heroSkillLevel(reward.level)}</Text>
              <Text style={styles.heroRewardBarValue}>{STRINGS.adventure.heroXpProgress(xpCurrent, xpTotal)}</Text>
            </View>
            <View style={styles.heroRewardTrack}><View style={[styles.heroRewardFill, { width: xpPct }]} /></View>
          </View>
          <View>
            <View style={styles.heroRewardBarMeta}>
              <Text style={styles.heroRewardBarLabel}>{STRINGS.adventure.heroHp}</Text>
              <Text style={styles.heroRewardBarValue}>{STRINGS.adventure.heroXpProgress(reward.hp_current, reward.hp_max)}</Text>
            </View>
            <View style={styles.heroRewardTrack}><View style={[styles.heroRewardFillHp, { width: hpPct }]} /></View>
          </View>
        </View>
      </View>
    </View>
  );
}



function PhaseGradeCard({
  grade,
  styles,
}: {
  grade: MissionGradeKey;
  styles: ReturnType<typeof createStyles>;
}) {
  const theme = getMissionGradeTheme(grade);
  return (
    <View style={[styles.phaseGradeCard, { backgroundColor: theme.bg, borderColor: theme.border, shadowColor: theme.accent }]}>
      <Text style={[styles.phaseGradeLabel, { color: theme.text }]}>{STRINGS.adventure.phaseGradeLabel}</Text>
      <Text style={[styles.phaseGradeValue, { backgroundColor: theme.accent }]}>{grade}</Text>
    </View>
  );
}

function formatItemRarity(rarity: string) {
  const labels = STRINGS.adventure.itemRarity as Record<string, string>;
  return labels[rarity] ?? rarity;
}

function SceneOverlay({ text, onContinue, styles }: { text: string; onContinue: () => void; styles: ReturnType<typeof createStyles> }) {
  const scene = splitSceneText(text);

  return (
    <Pressable style={styles.sceneOverlay} onPress={onContinue}>
      {scene.episode ? <Text style={styles.sceneEpisode}>{scene.episode}</Text> : null}
      <Text style={styles.sceneTitle}>{scene.location}</Text>
      {scene.time ? <Text style={styles.sceneTime}>{scene.time}</Text> : null}
      <Text style={styles.sceneHint}>{STRINGS.adventure.tapToContinue} {CONTINUE_MARK}</Text>
    </Pressable>
  );
}

function ChatEntryView({
  entry,
  langCode,
  onCharacterOpen,
  styles,
}: {
  entry: AdventureChatEntry;
  langCode: string;
  onCharacterOpen: (name: string) => void;
  styles: ReturnType<typeof createStyles>;
}) {
  if (entry.kind === "scene") return <Text style={styles.scene}>{entry.text}</Text>;
  if (entry.kind === "narrative") return <Text style={styles.narrative}>{entry.text}</Text>;
  if (entry.kind === "situation") {
    return (
      <View style={styles.situation}>
        <Text style={styles.situationContext}>{entry.context}</Text>
        <Text style={styles.situationPrompt}>{entry.prompt}</Text>
      </View>
    );
  }
  if (entry.kind === "npc") {
    const avatar = getCharacterAvatar(entry.npc);
    return (
      <View style={styles.npcWrapper}>
        <Pressable onPress={() => onCharacterOpen(entry.npc)} style={styles.avatarButton}>
          <CharacterAvatar
            emoji=""
            langCode={langCode}
            name={entry.npc}
            size={36}
            slug={avatar?.slug}
            style={styles.npcAvatar}
          />
        </Pressable>
        <View style={styles.npcBody}>
          {entry.isNew && (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>✦ {STRINGS.adventure.newCharacterLabel}</Text>
            </View>
          )}
          <Text style={styles.npcName}>{entry.npc}</Text>
          <View style={styles.npcBubble}>
            <Text style={styles.npcLine}>{entry.line}</Text>
            {entry.translation ? (
              <View style={styles.translationLine}>
                <Text style={styles.translationLineText}>
                  <Text style={styles.translationPrefix}>∿ </Text>
                  {entry.translation}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    );
  }
  if (entry.kind === "player" || entry.kind === "answer") {
    const isAnswer = entry.kind === "answer";
    const correct = isAnswer ? entry.correct : undefined;
    const rewards = isAnswer ? entry.rewards : [];
    const correctText = isAnswer ? entry.correctText : undefined;
    const hpLoss = isAnswer ? entry.hpLoss ?? 0 : 0;
    const hasFeedbackBadges = Boolean((rewards && rewards.length > 0) || hpLoss > 0);

    let bubbleStyle = styles.playerBubble;
    if (isAnswer) {
      bubbleStyle = correct ? styles.correctBubble : styles.wrongBubble;
    }

    return (
      <View style={styles.playerWrapper}>
        <View style={bubbleStyle}>
          <Text style={styles.playerText}>{entry.text}</Text>
          {!correct && correctText ? (
            <View style={styles.correctAnswerHint}>
              <Text style={styles.correctAnswerHintText}>{STRINGS.adventure.answerCorrect(correctText)}</Text>
            </View>
          ) : null}
        </View>
        <View style={styles.playerMeta}>
          {hasFeedbackBadges ? (
            <View style={styles.rewardStack}>
              {rewards?.map((reward) => (
                <View style={reward.isItem ? styles.itemReward : styles.rewardBadge} key={reward.id}>
                  {reward.emoji ? <Text style={styles.rewardEmoji}>{reward.emoji}</Text> : null}
                  <View>
                    {reward.isItem && reward.title ? (
                      <>
                        <Text style={styles.itemRewardLabel}>{reward.text}</Text>
                        <Text style={styles.itemRewardText}>{reward.title}</Text>
                      </>
                    ) : (
                      <>
                        {reward.tier ? (
                          <View style={styles.rewardMetaRow}>
                            {reward.promoted ? <Feather name="arrow-up" size={10} style={styles.rewardMetaIcon} /> : null}
                            <Text style={styles.rewardMeta}>{wordRewardStatus(reward)}</Text>
                          </View>
                        ) : null}
                        <Text style={styles.rewardText}>{reward.text}</Text>
                      </>
                    )}
                  </View>
                </View>
              ))}
              {hpLoss > 0 ? (
                <View style={styles.hpLossBadge}>
                  <Text style={styles.hpLossText}>-{hpLoss} HP</Text>
                </View>
              ) : null}
            </View>
          ) : null}
          <View style={styles.playerLetterBadge}>
            <Text style={styles.playerLetterBadgeText}>{entry.label}</Text>
          </View>
        </View>
      </View>
    );
  }
  if (entry.kind === "wrong_hint") {
    return (
      <View style={styles.wrongHint}>
        <Text style={styles.wrongHintLabel}>{STRINGS.adventure.correctFormLabel}</Text>
        <Text style={styles.answerText}>{entry.correctText}</Text>
      </View>
    );
  }
  if (entry.kind === "pattern") {
    return (
      <View style={styles.patternBox}>
        <Text style={styles.patternLabel}>{STRINGS.adventure.grammarLabel}</Text>
        <View style={styles.patternParts}>
          {entry.parts.map((part, i) => (
            <Text key={i} style={part.isKey ? styles.patternKey : styles.patternPartText}>
              {part.text}
            </Text>
          ))}
        </View>
        <View style={styles.patternExampleBlock}>
          <Text style={styles.patternExample}>{entry.example}</Text>
          <Text style={styles.patternTranslation}>{entry.translation}</Text>
        </View>
        <View style={styles.patternNoteBlock}>
          <Text style={styles.patternNoteIcon}>💡</Text>
          <Text style={styles.patternNoteText}>{entry.note}</Text>
        </View>
      </View>
    );
  }
  if (entry.kind === "reveal") {
    return (
      <View style={styles.revealBox}>
        <Text style={styles.revealPhrase}>{entry.phrase}</Text>
        <Text style={styles.revealMeaning}>{entry.meaning}</Text>
        {entry.note ? <Text style={styles.revealNote}>💡 {entry.note}</Text> : null}
      </View>
    );
  }
  if (entry.kind === "vocab_list") {
    return (
      <View style={styles.vocabContainer}>
        {entry.items.map(({ target, native }) => (
          <View key={target} style={styles.vocabItem}>
            <Text style={styles.vocabTarget}>{target}</Text>
            <Text style={styles.vocabNative}>{native}</Text>
          </View>
        ))}
      </View>
    );
  }
  return null;
}

function resolveCharacter(name: string, characters: ApiAdventureCharacter[], langCode: string): ApiAdventureCharacter {
  const found = characters.find((character) => character.name === name);
  if (found) return found;
  const avatar = getCharacterAvatar(name);
  return {
    id: 0,
    slug: avatar?.slug ?? name.toLowerCase().replace(/\s+/g, "-"),
    name,
    role: "",
    emoji: avatar?.emoji ?? "",
    character_type: "npc",
    description: "",
    quote: "",
    lang_bridge: langCode.toUpperCase() !== "PT",
    order: 0,
    is_met: true,
  };
}

function CompletionStage({
  stage,
  phaseNumber,
  words,
  earnedItem,
  earnedItemsCount,
  earnedItemIndex,
  earnedChest,
  earnedChestsCount,
  heroReward,
  phaseGrade,
  onNext,
  styles,
}: {
  stage: "trophy" | "words" | "chest" | "item";
  phaseNumber: number;
  words: string[];
  earnedItem: { emoji: string; name: string; lore: string; rarity: string; source_character_name?: string | null } | null;
  earnedItemsCount: number;
  earnedItemIndex: number;
  earnedChest: { chest_tier: string; status: string; phase_score: number; is_ready: boolean } | null;
  earnedChestsCount: number;
  heroReward: HeroReward | null;
  phaseGrade: MissionGradeKey | null;
  onNext: () => void;
  styles: ReturnType<typeof createStyles>;
}) {
  return (
    <View style={styles.complete}>
      {stage === "trophy" ? (
        <>
          <View style={styles.trophyBadge}><Feather name="award" size={46} style={styles.trophyIcon} /></View>
          <Text style={styles.meta}>{STRINGS.adventure.phaseCompleted}</Text>
          <Text style={styles.completeTitle}>{STRINGS.adventure.phaseLabel(phaseNumber)}</Text>
          {phaseGrade ? <PhaseGradeCard grade={phaseGrade} styles={styles} /> : null}
          <View style={styles.starRow}>{[1, 2, 3].map((star) => <Feather key={star} name="star" size={26} style={styles.starIcon} />)}</View>
          {heroReward ? <HeroRewardCard reward={heroReward} styles={styles} /> : null}
        </>
      ) : null}
      {stage === "words" ? (
        <>
          <Text style={styles.meta}>{STRINGS.adventure.practicedWords}</Text>
          <View style={styles.wordChipGrid}>
            {words.map((word) => <Text style={styles.wordChip} key={word}>{word}</Text>)}
          </View>
        </>
      ) : null}
      {stage === "chest" ? (
        <>
          <View style={styles.chestReveal}>
            <Text style={styles.chestLid}>====</Text>
            <Text style={styles.chestBox}>[]</Text>
          </View>
          <Text style={styles.meta}>{STRINGS.adventure.chestRewardLabel}</Text>
          <Text style={styles.completeTitle}>{STRINGS.adventure.chestFoundTitle}</Text>
          {earnedChest ? (
            <View style={styles.completionSummaryGrid}>
              <Text style={styles.completionSummaryChip}>{STRINGS.adventure.chestTitle(earnedChest.chest_tier)}</Text>
              <Text style={styles.completionSummaryChip}>{earnedChest.phase_score}%</Text>
              {earnedChestsCount > 1 ? <Text style={styles.completionSummaryChip}>x{earnedChestsCount}</Text> : null}
            </View>
          ) : null}
          <Text style={styles.translation}>{STRINGS.adventure.chestFoundHint}</Text>
        </>
      ) : null}
      {stage === "item" && earnedItem ? (
        <>
          <View style={styles.itemReveal}><Text style={styles.itemRevealEmoji}>{earnedItem.emoji}</Text></View>
          <View style={styles.itemChestReplay}>
          <View style={styles.chestReveal}>
            <Feather name="zap" size={22} style={styles.chestSparkLeft} />
            <Text style={styles.chestLid}>====</Text>
            <Text style={styles.chestBox}>[]</Text>
            <Text style={styles.itemEmoji}>{earnedItem.emoji}</Text>
            <Feather name="zap" size={22} style={styles.chestSparkRight} />
          </View>
          </View>
          <Text style={styles.meta}>{STRINGS.adventure.earnedItem}</Text>
          <Text style={styles.completeTitle}>{earnedItem.name}</Text>
          {earnedItemsCount > 1 ? <Text style={styles.completionSummaryChip}>{earnedItemIndex + 1} / {earnedItemsCount}</Text> : null}
          {earnedItem.source_character_name ? <Text style={styles.meta}>{STRINGS.adventure.earnedItemFrom(earnedItem.source_character_name)}</Text> : null}
          <Text style={styles.meta}>{earnedItem.rarity}</Text>
          <Text style={styles.translation}>{earnedItem.lore}</Text>
        </>
      ) : null}
      <Pressable style={styles.primaryButton} onPress={onNext}>
        <Text style={styles.primaryText}>{stage === "item" ? STRINGS.adventure.backToMap : stage === "chest" && !earnedItem ? STRINGS.adventure.backToMap : STRINGS.actions.continue}</Text>
      </Pressable>
    </View>
  );
}

function State({ message, styles }: { message: string; styles: ReturnType<typeof createStyles> }) {
  return (
    <View style={styles.complete}>
      <Text style={styles.translation}>{message}</Text>
    </View>
  );
}
