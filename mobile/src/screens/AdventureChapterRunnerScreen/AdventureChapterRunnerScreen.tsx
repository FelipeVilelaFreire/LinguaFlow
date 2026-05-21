import { router, useLocalSearchParams, type Href } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import {
  getAdventurePhaseStartSectionIndex,
  useAdventureChapters,
  useAdventurePhaseRunner,
  useAdventureSectionRunner,
} from "@linguaflow/shared-core/hooks/adventure";
import type { AdventureChatEntry } from "@linguaflow/shared-core/hooks/adventure";
import { STRINGS, adventureService, getCharacterAvatar, useActiveGoal, type ApiAdventureCharacter, type PhaseSection } from "@linguaflow/shared-core";
import { AdventureCharacterModal } from "@/src/components/modals";
import { CharacterAvatar } from "@/src/components/shared";
import { styles } from "./AdventureChapterRunnerScreen.styles";

export function AdventureChapterRunnerScreen({ phaseId }: { phaseId: number }) {
  const params = useLocalSearchParams<{ phase?: string; lang?: string; source?: string; name?: string; section?: string; words?: string }>();
  const { goal } = useActiveGoal();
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

  if (runner.loading) return <State message={STRINGS.adventure.phaseLoading} />;
  if (runner.error) return <State message={runner.error} />;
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
        onNext={runner.nextStage}
      />
    );
  }
  if (!runner.currentSection) return <State message={STRINGS.adventure.phaseEmptySections} />;

  return (
    <SectionRunner
      section={runner.currentSection}
      sectionNumber={runner.sectionIndex + 1}
      totalSections={runner.sections.length}
      langCode={langCode}
      sourceLangCode={sourceLangCode}
      firstName={firstName}
      onBack={() => router.replace("/adventure/map" as Href)}
      onComplete={runner.completeSection}
    />
  );
}

function SectionRunner({
  section,
  sectionNumber,
  totalSections,
  langCode,
  sourceLangCode,
  firstName,
  onBack,
  onComplete,
}: {
  section: PhaseSection;
  sectionNumber: number;
  totalSections: number;
  langCode: string;
  sourceLangCode: string;
  firstName: string;
  onBack: () => void;
  onComplete: (mistakes: number) => void;
}) {
  const [input, setInput] = useState("");
  const [recapOpen, setRecapOpen] = useState(false);
  const [characters, setCharacters] = useState<ApiAdventureCharacter[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<ApiAdventureCharacter | null>(null);
  const runner = useAdventureSectionRunner({ section, sectionNumber, langCode, sourceLangCode, firstName, onComplete });
  const latestEntry = runner.entries[runner.entries.length - 1];
  const sceneEntry = runner.phase === "tap" && latestEntry?.kind === "scene" ? latestEntry : null;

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
    return (
      <View style={styles.container}>
        <View style={styles.summaryOverlay}>
          <View style={styles.summaryCheck}><Text style={styles.summaryCheckText}>✓</Text></View>
          <Text style={styles.meta}>{STRINGS.adventure.sectionLabel(sectionNumber, totalSections)}</Text>
          <Text style={styles.completeTitle}>{STRINGS.adventure.sectionCompleteShort}</Text>
          <Text style={styles.meta}>{STRINGS.adventure.correctCount(runner.summary.correct)} · {STRINGS.adventure.mistakesCount(runner.summary.mistakes)} · {runner.summary.xp} XP</Text>
          {runner.summary.words.map((word) => <Text style={styles.wordChip} key={word.target}>{word.target}</Text>)}
          <Pressable style={styles.primaryButton} onPress={runner.completeSummary}><Text style={styles.primaryText}>{STRINGS.actions.continue}</Text></Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topbar}>
        <Pressable style={styles.backButton} onPress={onBack}><Text style={styles.backText}>{STRINGS.actions.back}</Text></Pressable>
        <Text style={styles.sectionLabel}>{STRINGS.adventure.sectionLabel(sectionNumber, totalSections)}</Text>
      </View>

      <ScrollView style={styles.chat} contentContainerStyle={styles.chatContent}>
        {section.recap ? (
          <View style={styles.recap}>
            <Pressable style={styles.recapButton} onPress={() => setRecapOpen(true)}>
              <Text style={styles.recapButtonText}>{STRINGS.adventure.recapButton}</Text>
            </Pressable>
          </View>
        ) : null}
        {runner.entries.map((entry) => (
          <ChatEntryView
            entry={entry}
            key={entry.id}
            langCode={langCode}
            onCharacterOpen={openCharacter}
          />
        ))}
        {runner.phase === "summary" && runner.summary ? (
          <View style={styles.summary}>
            <Text style={styles.completeTitle}>{STRINGS.adventure.completeSection}</Text>
            <Text style={styles.meta}>{STRINGS.adventure.correctCount(runner.summary.correct)} · {STRINGS.adventure.mistakesCount(runner.summary.mistakes)} · {runner.summary.xp} XP</Text>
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

      {(runner.phase === "tap" || runner.phase === "readyComplete") ? (
        <View style={styles.footer}>
          <Pressable style={styles.primaryButton} onPress={runner.continueStep}>
            <Text style={styles.primaryText}>{runner.phase === "readyComplete" ? STRINGS.adventure.finish : STRINGS.actions.continue}</Text>
          </Pressable>
        </View>
      ) : null}
      {sceneEntry ? <SceneOverlay text={sceneEntry.text} onContinue={runner.continueStep} /> : null}
      {recapOpen && section.recap ? (
        <View style={styles.recapOverlay}>
          <View>
            <Text style={styles.recapTitle}>{STRINGS.adventure.recapTitle}</Text>
            <Text style={styles.recapText}>{section.recap.story}</Text>
            {section.recap.now ? <Text style={styles.recapNow}>{section.recap.now}</Text> : null}
            {section.recap.characters?.length ? (
              <View style={styles.recapCharacters}>
                {section.recap.characters.map((name) => {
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
          </View>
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
    </View>
  );
}

function SceneOverlay({ text, onContinue }: { text: string; onContinue: () => void }) {
  const parts = text.split(" · ");
  const location = parts[0] ?? text;
  const time = parts[1];
  const episode = parts[2];

  return (
    <Pressable style={styles.sceneOverlay} onPress={onContinue}>
      {episode ? <Text style={styles.sceneEpisode}>{episode}</Text> : null}
      <Text style={styles.sceneTitle}>{location}</Text>
      {time ? <Text style={styles.sceneTime}>{time}</Text> : null}
      <Text style={styles.sceneHint}>{STRINGS.adventure.tapToContinue} ›</Text>
    </Pressable>
  );
}

function ChatEntryView({
  entry,
  langCode,
  onCharacterOpen,
}: {
  entry: AdventureChatEntry;
  langCode: string;
  onCharacterOpen: (name: string) => void;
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
      <View style={styles.npc}>
        <Pressable onPress={() => onCharacterOpen(entry.npc)}>
          <CharacterAvatar
            emoji=""
            langCode={langCode}
            name={entry.npc}
            size={44}
            slug={avatar?.slug}
            style={styles.npcAvatar}
          />
        </Pressable>
        <View style={styles.npcText}>
          <Text style={styles.npcName}>{entry.npc}</Text>
          <Text style={styles.npcLine}>{entry.line}</Text>
          {entry.translation ? <Text style={styles.translation}>{entry.translation}</Text> : null}
        </View>
      </View>
    );
  }
  if (entry.kind === "player") return <Text style={styles.player}>{entry.text}</Text>;
  if (entry.kind === "answer") {
    return (
      <View style={entry.correct ? styles.correct : styles.wrong}>
        {entry.rewards && entry.rewards.length > 0 ? (
          <View style={styles.rewardStack}>
            {entry.rewards.map((reward) => (
              <View style={reward.isItem ? styles.itemReward : styles.rewardBadge} key={reward.id}>
                {reward.emoji ? <Text style={styles.rewardEmoji}>{reward.emoji}</Text> : null}
                <View>
                  <Text style={reward.isItem ? styles.itemRewardText : styles.rewardText}>{reward.text}</Text>
                  {reward.title ? <Text style={styles.itemRewardTitle}>{reward.title}</Text> : null}
                </View>
              </View>
            ))}
          </View>
        ) : null}
        <Text style={styles.answerText}>{entry.text}</Text>
        {!entry.correct && entry.correctText ? <Text style={styles.translation}>{STRINGS.adventure.answerCorrect(entry.correctText)}</Text> : null}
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
      <View style={styles.narrativeBox}>
        <Text style={styles.npcLine}>{entry.example}</Text>
        <Text style={styles.translation}>{entry.translation}</Text>
        <Text style={styles.translation}>{entry.note}</Text>
      </View>
    );
  }
  if (entry.kind === "reveal") return <View style={styles.narrativeBox}><Text style={styles.reveal}>{entry.phrase}</Text><Text style={styles.translation}>{entry.meaning}</Text></View>;
  return <View style={styles.narrativeBox}>{entry.items.map((item) => <Text style={styles.vocab} key={item.target}>{item.target} · {item.native}</Text>)}</View>;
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
  onNext,
}: {
  stage: "trophy" | "words" | "chest" | "item";
  phaseNumber: number;
  words: string[];
  earnedItem: { emoji: string; name: string; lore: string; rarity: string; source_character_name?: string | null } | null;
  earnedItemsCount: number;
  earnedItemIndex: number;
  earnedChest: { chest_tier: string; status: string; phase_score: number; is_ready: boolean } | null;
  onNext: () => void;
}) {
  return (
    <View style={styles.complete}>
      {stage === "trophy" ? (
        <>
          <View style={styles.trophyBadge}><Text style={styles.trophyIcon}>🏆</Text></View>
          <Text style={styles.meta}>{STRINGS.adventure.phaseCompleted}</Text>
          <Text style={styles.completeTitle}>{STRINGS.adventure.phaseLabel(phaseNumber)}</Text>
          {earnedChest ? (
            <View style={styles.completionSummaryGrid}>
              <Text style={styles.completionSummaryChip}>{earnedChest.phase_score}%</Text>
              <Text style={styles.completionSummaryChip}>{STRINGS.adventure.chestTitle(earnedChest.chest_tier)}</Text>
            </View>
          ) : null}
          <Text style={styles.starRow}>★ ★ ★</Text>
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
            <Text style={styles.chestSparkLeft}>*</Text>
            <Text style={styles.chestLid}>====</Text>
            <Text style={styles.chestBox}>[]</Text>
            <Text style={styles.chestSparkRight}>*</Text>
          </View>
          <Text style={styles.meta}>{STRINGS.adventure.chestRewardLabel}</Text>
          <Text style={styles.completeTitle}>{STRINGS.adventure.chestFoundTitle}</Text>
          {earnedChest ? (
            <View style={styles.completionSummaryGrid}>
              <Text style={styles.completionSummaryChip}>{STRINGS.adventure.chestTitle(earnedChest.chest_tier)}</Text>
              <Text style={styles.completionSummaryChip}>{earnedChest.phase_score}%</Text>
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
            <Text style={styles.chestSparkLeft}>✦</Text>
            <Text style={styles.chestLid}>▔▔▔</Text>
            <Text style={styles.chestBox}>▰</Text>
            <Text style={styles.itemEmoji}>{earnedItem.emoji}</Text>
            <Text style={styles.chestSparkRight}>✦</Text>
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

function State({ message }: { message: string }) {
  return (
    <View style={styles.complete}>
      <Text style={styles.translation}>{message}</Text>
    </View>
  );
}
