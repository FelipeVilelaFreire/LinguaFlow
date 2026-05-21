"use client";

import {
  getAdventurePhaseStartSectionIndex,
  useAdventureChapters,
  useAdventurePhaseRunner,
  useAdventureSectionRunner,
} from "@linguaflow/shared-core/hooks/adventure";
import type { AdventureChatEntry } from "@linguaflow/shared-core/hooks/adventure";
import { adventureService, getAdventureColors, getAdventureThemeVars, getCharacterAvatar, ROUTES as APP_ROUTES, STRINGS, useActiveGoal } from "@linguaflow/shared-core";
import type { ApiAdventureCharacter } from "@linguaflow/shared-core";
import { Gift, Star, Trophy, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { AdventureCharacterModal } from "@/src/components/modals";
import { AdventureModuleShell } from "@/src/components/features/adventure";
import { CharacterAvatar } from "@/src/components/shared";
import { audioService } from "@/src/lib/audioService";
import styles from "./AdventureChapterRunnerScreen.module.css";

export function AdventureChapterRunnerScreen({ phaseId }: { phaseId: number }) {
  const router = useRouter();
  const search = useSearchParams();
  const { goal } = useActiveGoal();
  const langCode = search.get("lang") ?? goal?.target_language?.code ?? "ES";
  const sourceLangCode = search.get("source") ?? goal?.source_language?.code ?? "PT";
  const firstName = search.get("name") ?? "";
  const themeStyle = getAdventureThemeVars(getAdventureColors(langCode, "dark")) as CSSProperties;
  const { chapters } = useAdventureChapters(langCode);
  const phaseMeta = chapters.flatMap((chapter) => chapter.phases).find((phase) => phase.id === phaseId);
  const phaseNumber = Number(search.get("phase") ?? phaseMeta?.number ?? "1");
  const querySection = search.get("section");
  const startSectionIndex = querySection === null
    ? (phaseMeta ? getAdventurePhaseStartSectionIndex(phaseMeta) : 0)
    : Math.max(0, Number(querySection) || 0);
  const queryWords = (search.get("words") ?? "").split(",").map((word) => word.trim()).filter(Boolean);
  const keyWords = queryWords.length > 0 ? queryWords : phaseMeta?.key_words ?? [];

  const runner = useAdventurePhaseRunner({
    phaseId,
    phaseNumber,
    keyWords,
    startSectionIndex,
    exitAfterSection: true,
    onExit: () => router.push(APP_ROUTES.adventureMap),
  });

  const body = (() => {
    if (runner.loading) return <State message={STRINGS.adventure.phaseLoading} style={themeStyle} />;
    if (runner.error) return <State message={runner.error} style={themeStyle} />;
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
          style={themeStyle}
        />
      );
    }
    if (!runner.currentSection) return <State message={STRINGS.adventure.phaseEmptySections} style={themeStyle} />;

    return (
      <SectionRunner
        section={runner.currentSection}
        sectionNumber={runner.sectionIndex + 1}
        totalSections={runner.sections.length}
        langCode={langCode}
        sourceLangCode={sourceLangCode}
        firstName={firstName}
        onBack={() => router.push(APP_ROUTES.adventureMap)}
        onComplete={runner.completeSection}
        style={themeStyle}
      />
    );
  })();

  return (
    <AdventureModuleShell
      activeTab="map"
      chapters={chapters}
      hideMobileChrome
      langCode={langCode}
      visibleTabs={["map", "inventory", "chests"]}
    >
      {body}
    </AdventureModuleShell>
  );
}

function SectionRunner(props: {
  section: Parameters<typeof useAdventureSectionRunner>[0]["section"];
  sectionNumber: number;
  totalSections: number;
  langCode: string;
  sourceLangCode: string;
  firstName: string;
  onBack: () => void;
  onComplete: (mistakes: number) => void;
  style: CSSProperties;
}) {
  const [input, setInput] = useState("");
  const [recapOpen, setRecapOpen] = useState(false);
  const [muted, setMuted] = useState(() => audioService.muted);
  const [characters, setCharacters] = useState<ApiAdventureCharacter[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<ApiAdventureCharacter | null>(null);
  const runner = useAdventureSectionRunner(props);
  const latestEntry = runner.entries[runner.entries.length - 1];
  const playedEntryIds = useRef<Set<string>>(new Set());
  const sceneEntry = runner.phase === "tap" && latestEntry?.kind === "scene" ? latestEntry : null;

  function submitInput() {
    runner.submitInput(input);
    setInput("");
  }

  function continueStep() {
    audioService.stop();
    runner.continueStep();
  }

  function openCharacter(name: string) {
    setSelectedCharacter(resolveCharacter(name, characters, props.langCode));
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

  useEffect(() => {
    playedEntryIds.current.clear();
    audioService.stop();
    return () => audioService.stop();
  }, [props.section]);

  useEffect(() => {
    if (!latestEntry || playedEntryIds.current.has(latestEntry.id)) return;
    playedEntryIds.current.add(latestEntry.id);
    if (latestEntry.kind === "npc") {
      audioService.speakOrPlay(
        latestEntry.audio_url,
        latestEntry.line,
        props.langCode,
        latestEntry.npc,
        latestEntry.pace,
        latestEntry.voice,
        latestEntry.speech_rate,
      );
    }
    if (latestEntry.kind === "answer") {
      if (latestEntry.correct) audioService.playCorrect();
      else audioService.playWrong();
    }
  }, [latestEntry, props.langCode]);

  if (runner.phase === "summary" && runner.summary) {
    return (
      <main className={styles.page} style={props.style}>
        <section className={styles.summaryOverlay}>
          <div className={styles.summaryCheck}>✓</div>
          <p>{STRINGS.adventure.sectionLabel(props.sectionNumber, props.totalSections)}</p>
          <h1>{STRINGS.adventure.sectionCompleteShort}</h1>
          <div className={styles.metrics}>
            <span>{STRINGS.adventure.correctCount(runner.summary.correct)}</span>
            <span>{STRINGS.adventure.mistakesCount(runner.summary.mistakes)}</span>
            <span>{runner.summary.xp} XP</span>
          </div>
          {runner.summary.words.length > 0 && (
            <div className={styles.words}>
              {runner.summary.words.map((word) => <span key={word.target}>{word.target}</span>)}
            </div>
          )}
          <button onClick={runner.completeSummary} type="button">{STRINGS.actions.continue}</button>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.page} style={props.style}>
      <header className={styles.topbar}>
        <button onClick={props.onBack} type="button">{STRINGS.actions.back}</button>
        <span>{STRINGS.adventure.sectionProgress(props.sectionNumber, props.totalSections)}</span>
        <button
          className={styles.audioButton}
          onClick={() => {
            audioService.setMuted(!muted);
            setMuted(audioService.muted);
          }}
          type="button"
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </header>

      {props.section.recap && (
        <section className={styles.recap}>
          <button onClick={() => setRecapOpen(true)} type="button">{STRINGS.adventure.recapButton}</button>
        </section>
      )}

      <section className={styles.chat}>
        {runner.entries.map((entry) => (
          <ChatEntryView
            entry={entry}
            key={entry.id}
            langCode={props.langCode}
            onCharacterOpen={openCharacter}
          />
        ))}
      </section>

      {runner.phase === "choosing" && runner.activeChoice && (
        <section className={styles.footer}>
          {runner.activeChoice.question && <p>{runner.activeChoice.question}</p>}
          <div className={`${styles.choiceGrid} ${runner.activeChoice.shaking ? styles.choiceGridShaking : ""}`}>
            {runner.activeChoice.options.map((option) => (
              <button key={option.id} onClick={() => runner.choose(option.id)} type="button">{option.text}</button>
            ))}
          </div>
        </section>
      )}

      {runner.phase === "input" && runner.activeInput && (
        <section className={styles.footer}>
          <p>{runner.activeInput.prompt}</p>
          {runner.activeInput.hint && <small>{runner.activeInput.hint}</small>}
          <div className={styles.inputRow}>
            <input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === "Enter" && submitInput()} />
            <button onClick={submitInput} type="button">{STRINGS.adventure.answer}</button>
          </div>
        </section>
      )}

      {(runner.phase === "tap" || runner.phase === "readyComplete") && (
        <section className={styles.footer}>
          <button onClick={continueStep} type="button">
            {runner.phase === "readyComplete" ? STRINGS.adventure.finish : STRINGS.actions.continue}
          </button>
        </section>
      )}

      {runner.phase === "summary" && runner.summary && (
        <section className={styles.summary}>
          <h1>{STRINGS.adventure.completeSection}</h1>
          <div className={styles.metrics}>
            <span>{STRINGS.adventure.correctCount(runner.summary.correct)}</span>
            <span>{STRINGS.adventure.mistakesCount(runner.summary.mistakes)}</span>
            <span>{runner.summary.xp} XP</span>
          </div>
          {runner.summary.words.length > 0 && (
            <div className={styles.words}>
              {runner.summary.words.map((word) => <span key={word.target}>{word.target}</span>)}
            </div>
          )}
          <button onClick={runner.completeSummary} type="button">{STRINGS.actions.continue}</button>
        </section>
      )}
      {sceneEntry ? <SceneOverlay text={sceneEntry.text} onContinue={continueStep} /> : null}
      {recapOpen && props.section.recap ? (
        <section className={styles.recapOverlay}>
          <div>
            <p>{STRINGS.adventure.recapTitle}</p>
            <h1>{props.section.recap.story}</h1>
            {props.section.recap.now ? <span className={styles.recapNow}>{props.section.recap.now}</span> : null}
            {props.section.recap.characters?.length ? (
              <div className={styles.recapCharacters}>
                {props.section.recap.characters.map((name) => {
                  const avatar = getCharacterAvatar(name);
                  return (
                    <button className={styles.recapCharacter} key={name} onClick={() => openCharacter(name)} type="button">
                      <CharacterAvatar emoji="" langCode={props.langCode} name={name} size={34} slug={avatar?.slug} />
                      <strong className={styles.recapCharacterName}>{name}</strong>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <button onClick={() => setRecapOpen(false)} type="button">{STRINGS.adventure.recapClose}</button>
        </section>
      ) : null}
      {selectedCharacter ? (
        <AdventureCharacterModal
          character={selectedCharacter}
          langCode={props.langCode}
          onClose={() => setSelectedCharacter(null)}
        />
      ) : null}
    </main>
  );
}

function SceneOverlay({ text, onContinue }: { text: string; onContinue: () => void }) {
  const parts = text.split(" · ");
  const location = parts[0] ?? text;
  const time = parts[1];
  const episode = parts[2];

  return (
    <button className={styles.sceneOverlay} onClick={onContinue} type="button">
      <span>{episode}</span>
      <strong>{location}</strong>
      {time ? <small>{time}</small> : null}
      <em>{STRINGS.adventure.tapToContinue} ›</em>
    </button>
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
  if (entry.kind === "scene") return <article className={styles.scene}>{entry.text}</article>;
  if (entry.kind === "narrative") return <article className={styles.narrative}><p>{entry.text}</p></article>;
  if (entry.kind === "situation") {
    return (
      <article className={styles.situation}>
        <strong>{entry.context}</strong>
        <p>{entry.prompt}</p>
      </article>
    );
  }
  if (entry.kind === "npc") {
    const avatar = getCharacterAvatar(entry.npc);
    return (
      <article className={styles.npc}>
        <button
          className={styles.avatarButton}
          onClick={() => onCharacterOpen(entry.npc)}
          type="button"
          aria-label={entry.npc}
        >
          <CharacterAvatar emoji="" langCode={langCode} name={entry.npc} size={42} slug={avatar?.slug} />
        </button>
        <div>
          <strong>{entry.npc}</strong>
          <p>{entry.line}</p>
          {entry.translation && <span>{entry.translation}</span>}
          <button
            className={styles.entryAudioButton}
            onClick={() => audioService.speakOrPlay(entry.audio_url, entry.line, langCode, entry.npc, entry.pace, entry.voice, entry.speech_rate)}
            type="button"
          >
            <Volume2 size={14} />
          </button>
        </div>
      </article>
    );
  }
  if (entry.kind === "player") return <article className={styles.player}><p>{entry.text}</p></article>;
  if (entry.kind === "answer") {
    return (
      <article className={entry.correct ? styles.correct : styles.wrong}>
        {entry.rewards && entry.rewards.length > 0 ? (
          <div className={styles.rewardStack}>
            {entry.rewards.map((reward) => (
              <span className={reward.isItem ? styles.itemReward : styles.rewardBadge} key={reward.id}>
                {reward.emoji ? <b>{reward.emoji}</b> : null}
                {reward.text}
                {reward.title ? <small>{reward.title}</small> : null}
              </span>
            ))}
          </div>
        ) : null}
        <p>{entry.text}</p>
        {!entry.correct && entry.correctText && <span>{STRINGS.adventure.answerCorrect(entry.correctText)}</span>}
      </article>
    );
  }
  if (entry.kind === "wrong_hint") {
    return (
      <article className={styles.wrongHint}>
        <span>{STRINGS.adventure.correctFormLabel}</span>
        <strong>{entry.correctText}</strong>
      </article>
    );
  }
  if (entry.kind === "pattern") {
    return (
      <article className={styles.pattern}>
        <p>{entry.parts.map((part) => <strong className={part.isKey ? styles.patternKey : undefined} key={`${part.text}-${part.isKey}`}>{part.text}</strong>)}</p>
        <span>{entry.example} · {entry.translation}</span>
        <small>{entry.note}</small>
      </article>
    );
  }
  if (entry.kind === "reveal") return <article className={styles.reveal}><strong>{entry.phrase}</strong><span>{entry.meaning}</span></article>;
  return <article className={styles.vocab}>{entry.items.map((item) => <span key={item.target}>{item.target} · {item.native}</span>)}</article>;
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
  style,
}: {
  stage: "trophy" | "words" | "chest" | "item";
  phaseNumber: number;
  words: string[];
  earnedItem: { emoji: string; name: string; lore: string; rarity: string; source_character_name?: string | null } | null;
  earnedItemsCount: number;
  earnedItemIndex: number;
  earnedChest: { chest_tier: string; status: string; phase_score: number; is_ready: boolean } | null;
  onNext: () => void;
  style: CSSProperties;
}) {
  useEffect(() => {
    if (stage === "trophy" || stage === "item") audioService.playComplete();
  }, [stage]);

  return (
    <main className={`${styles.complete} ${styles[`complete-${stage}`]}`} style={style}>
      {stage === "trophy" && (
        <>
          <div className={styles.trophyBadge}><Trophy size={42} /></div>
          <p>{STRINGS.adventure.phaseCompleted}</p>
          <h1>{STRINGS.adventure.phaseLabel(phaseNumber)}</h1>
          {earnedChest ? (
            <div className={styles.completionSummaryGrid}>
              <span>{earnedChest.phase_score}%</span>
              <span>{STRINGS.adventure.chestTitle(earnedChest.chest_tier)}</span>
            </div>
          ) : null}
          <div className={styles.stars}>
            {[1, 2, 3].map((star) => <Star fill="currentColor" key={star} size={30} />)}
          </div>
        </>
      )}
      {stage === "words" && (
        <>
          <p>{STRINGS.adventure.practicedWords}</p>
          <div className={styles.wordReviewGrid}>{words.map((word) => <span key={word}>{word}</span>)}</div>
        </>
      )}
      {stage === "chest" && (
        <>
          <div className={styles.chestReveal}>
            <div className={styles.chestLid} />
            <div className={styles.chestBox}><Gift size={34} /></div>
            <span className={styles.sparkOne}>*</span>
            <span className={styles.sparkTwo}>*</span>
          </div>
          <p>{STRINGS.adventure.chestRewardLabel}</p>
          <h1>{STRINGS.adventure.chestFoundTitle}</h1>
          {earnedChest ? (
            <div className={styles.chestMeta}>
              <span>{STRINGS.adventure.chestTitle(earnedChest.chest_tier)}</span>
              <span>{earnedChest.phase_score}%</span>
            </div>
          ) : null}
          <small>{STRINGS.adventure.chestFoundHint}</small>
        </>
      )}
      {stage === "item" && earnedItem && (
        <>
          <div className={styles.itemReveal}>{earnedItem.emoji}</div>
          <div className={styles.itemChestReplay}>
          <div className={styles.chestReveal}>
            <div className={styles.chestLid} />
            <div className={styles.chestBox}><Gift size={34} /></div>
            <div className={styles.chestTreasure}>{earnedItem.emoji}</div>
            <span className={styles.sparkOne}>✦</span>
            <span className={styles.sparkTwo}>✦</span>
          </div>
          </div>
          <p>{STRINGS.adventure.earnedItem}</p>
          <h1>{earnedItem.name}</h1>
          {earnedItemsCount > 1 ? <span className={styles.itemCounter}>{earnedItemIndex + 1} / {earnedItemsCount}</span> : null}
          {earnedItem.source_character_name ? <span>{STRINGS.adventure.earnedItemFrom(earnedItem.source_character_name)}</span> : null}
          <span>{earnedItem.rarity}</span>
          <small>{earnedItem.lore}</small>
        </>
      )}
      <button onClick={onNext} type="button">
        {stage === "item" ? STRINGS.adventure.backToMap : stage === "chest" && !earnedItem ? STRINGS.adventure.backToMap : STRINGS.actions.continue}
      </button>
    </main>
  );
}

function State({ message, style }: { message: string; style?: CSSProperties }) {
  return (
    <main className={styles.page} style={style}>
      <Link href={APP_ROUTES.adventureMap}>{STRINGS.adventure.backToMap}</Link>
      <p>{message}</p>
    </main>
  );
}

