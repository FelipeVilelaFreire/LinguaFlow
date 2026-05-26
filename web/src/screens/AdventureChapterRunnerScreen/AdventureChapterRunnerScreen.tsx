"use client";

import {
  type AdventureHeroStatus,
  getAdventurePhaseStartSectionIndex,
  useAdventureChapters,
  useAdventurePhaseRunner,
  useAdventureSectionRunner,
} from "@linguaflow/shared-core/hooks/adventure";
import type { AdventureChatEntry } from "@linguaflow/shared-core/hooks/adventure";
import { adventureService, getAdventureColors, getAdventureThemeVars, getCharacterAvatar, getMissionGradeTheme, ROUTES as APP_ROUTES, STRINGS, useActiveGoal } from "@linguaflow/shared-core";
import type { AdventureSectionResult, ApiAdventureCharacter, HeroReward, MissionGradeKey } from "@linguaflow/shared-core";
import { ArrowRight, Check, ChevronLeft, Gift, History, Lightbulb, Star, Trophy } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AdventureCharacterModal } from "@/src/components/modals";
import { CharacterAvatar } from "@/src/components/shared";
import styles from "./AdventureChapterRunnerScreen.module.css";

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

function formatSceneContext(text: string) {
  const scene = splitSceneText(text);
  return [scene.episode, scene.time].filter(Boolean).join(" · ") || scene.time || scene.episode || scene.location;
}

function wordTierClass(tier?: string) {
  const normalized = (tier ?? "").toLowerCase();
  if (normalized === "prata") return styles.wordTierSilver;
  if (normalized === "ouro") return styles.wordTierGold;
  if (normalized === "diamante") return styles.wordTierDiamond;
  if (normalized === "esmeralda") return styles.wordTierEmerald;
  return styles.wordTierBronze;
}

function wordRewardStatus(word: { tier?: string; promoted?: boolean; created?: boolean }) {
  if (!word.tier) return "";
  if (word.promoted) return `${STRINGS.adventure.wordPromotedLabel}${TEXT_SEPARATOR}${word.tier}`;
  if (word.created) return `${STRINGS.adventure.wordNewLabel}${TEXT_SEPARATOR}${word.tier}`;
  return STRINGS.adventure.wordReward(word.tier);
}

function formatRecoveryLabel(value?: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function AdventureChapterRunnerScreen({ phaseId }: { phaseId: number }) {
  const router = useRouter();
  const search = useSearchParams();
  const { goal, isLoading: goalLoading } = useActiveGoal();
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

  if (goalLoading && !goal && !search.get("lang")) return <State message={STRINGS.adventure.phaseLoading} style={themeStyle} />;

  return (
    <AdventureChapterRunnerExperience
      phaseId={phaseId}
      phaseNumber={phaseNumber}
      keyWords={keyWords}
      startSectionIndex={startSectionIndex}
      langCode={langCode}
      sourceLangCode={sourceLangCode}
      firstName={firstName}
      onBack={() => router.push(APP_ROUTES.adventureMap)}
      onExit={() => router.push(APP_ROUTES.adventureMap)}
    />
  );
}

export function AdventureChapterRunnerExperience({
  firstName,
  keyWords,
  langCode,
  onBack,
  onExit,
  phaseId,
  phaseNumber,
  sourceLangCode,
  startSectionIndex,
}: {
  phaseId: number;
  phaseNumber: number;
  keyWords?: string[];
  startSectionIndex: number;
  langCode: string;
  sourceLangCode: string;
  firstName: string;
  onBack: () => void;
  onExit: () => void;
}) {
  const themeStyle = getAdventureThemeVars(getAdventureColors(langCode, "dark")) as CSSProperties;
  const runner = useAdventurePhaseRunner({
    phaseId,
    phaseNumber,
    keyWords,
    startSectionIndex,
    exitAfterSection: true,
    onExit,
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
          earnedChestsCount={runner.earnedChests.length}
          heroReward={runner.heroReward}
          phaseGrade={runner.phaseGrade}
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
        heroStatus={runner.heroStatus}
        langCode={langCode}
        sourceLangCode={sourceLangCode}
        firstName={firstName}
        onBack={onBack}
        onComplete={runner.completeSection}
        onHeroReward={runner.applyHeroReward}
        onSectionResult={runner.recordSectionResult}
        style={themeStyle}
      />
    );
  })();

  return body;
}

function SectionRunner(props: {
  section: Parameters<typeof useAdventureSectionRunner>[0]["section"];
  sectionNumber: number;
  totalSections: number;
  heroStatus: AdventureHeroStatus | null;
  langCode: string;
  sourceLangCode: string;
  firstName: string;
  onBack: () => void;
  onComplete: (mistakes: number) => void;
  onHeroReward: (reward: HeroReward | null) => void;
  onSectionResult: Parameters<typeof useAdventureSectionRunner>[0]["onSectionResult"];
  style: CSSProperties;
}) {
  const [input, setInput] = useState("");
  const [recapOpen, setRecapOpen] = useState(false);
  const [characters, setCharacters] = useState<ApiAdventureCharacter[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<ApiAdventureCharacter | null>(null);
  const runner = useAdventureSectionRunner(props);
  const latestEntry = runner.entries[runner.entries.length - 1];
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const sceneEntry = runner.phase === "tap" && latestEntry?.kind === "scene" ? latestEntry : null;
  const currentSceneContext = (() => {
    const scene = [...runner.entries].reverse().find((entry) => entry.kind === "scene");
    return scene?.kind === "scene" ? formatSceneContext(scene.text) : null;
  })();
  const sectionSceneContext = (() => {
    const steps = props.section.type === "narrativa" ? props.section.beats : props.section.steps;
    const scene = steps.find((step) => step.kind === "scene");
    return scene?.kind === "scene" ? formatSceneContext(scene.text) : null;
  })();
  const headerSceneContext = currentSceneContext || sectionSceneContext;

  function submitInput() {
    runner.submitInput(input);
    setInput("");
  }

  function continueStep() {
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
    const timer = window.setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [runner.entries.length, runner.phase, runner.activeChoice, runner.activeInput]);

  if (runner.phase === "summary" && runner.summary) {
    const isExhausted = Boolean(runner.summary.heroReward?.is_exhausted || (runner.summary.heroReward?.hp_current ?? 1) <= 0);
    const retryRequired = Boolean(runner.summary.sectionResult?.retry_required);
    const recoveryLabel = formatRecoveryLabel(runner.summary.heroReward?.next_passive_recovery_at);
    const summaryWords = runner.summary.wordRewards.length > 0
      ? runner.summary.wordRewards
      : runner.summary.words.map((word) => ({ ...word, word_id: word.target, tier: "", promoted: false, created: true }));
    return (
      <main className={styles.page} style={props.style}>
        <section className={styles.summaryOverlay}>
          <div className={styles.summaryScroll}>
            <div className={styles.summaryHero}>
              <div className={styles.summaryCheck}><Check size={32} /></div>
              <p>{STRINGS.adventure.sectionLabel(props.sectionNumber, props.totalSections)}</p>
              <h1>{retryRequired ? STRINGS.adventure.sectionRetryShort : STRINGS.adventure.sectionCompleteShort}</h1>
              {retryRequired ? <span className={styles.summaryRetryDetail}>{STRINGS.adventure.sectionRetryDetail}</span> : null}
              <div className={styles.metrics}>
                <span>{STRINGS.adventure.correctCount(runner.summary.correct)}</span>
                <span>{STRINGS.adventure.mistakesCount(runner.summary.mistakes)}</span>
                <span>{runner.summary.xp} XP</span>
              </div>
            </div>

            {runner.summary.sectionResult ? <GradeCard result={runner.summary.sectionResult} /> : null}

            {runner.summary.heroReward ? <HeroRewardCard reward={runner.summary.heroReward} /> : null}

            {isExhausted && runner.summary.heroReward ? (
              <section className={styles.exhaustedPanel}>
                <h2>{STRINGS.adventure.heroExhaustedTitle}</h2>
                <p>{STRINGS.adventure.heroExhaustedDetail(runner.summary.heroReward.passive_recovery_amount, runner.summary.heroReward.passive_recovery_hours)}</p>
                {recoveryLabel ? <span>{STRINGS.adventure.heroNextRecovery(recoveryLabel)}</span> : null}
              </section>
            ) : null}

            {runner.summary.newCharacters.length > 0 ? (
              <SummaryBlock title={STRINGS.adventure.charactersFoundLabel}>
                <div className={styles.summaryCharacterGrid}>
                  {runner.summary.newCharacters.map((character) => {
                    const avatar = getCharacterAvatar(character.name);
                    return (
                      <button className={styles.summaryCharacterCard} key={character.name} onClick={() => openCharacter(character.name)} type="button">
                        <CharacterAvatar emoji="" langCode={props.langCode} name={character.name} size={42} slug={character.slug ?? avatar?.slug} />
                        <strong>{character.name}</strong>
                      </button>
                    );
                  })}
                </div>
              </SummaryBlock>
            ) : null}

            {summaryWords.length > 0 ? (
              <SummaryBlock title={STRINGS.adventure.wordsUnlockedLabel}>
                <div className={styles.summaryWordGrid}>
                  {summaryWords.map((word) => (
                    <article className={`${styles.summaryWordCard} ${wordTierClass(word.tier)} ${word.promoted ? styles.summaryWordPromoted : ""}`} key={word.word_id}>
                      <span>+1</span>
                      <div>
                        <strong>{word.target}</strong>
                        <small>{word.native}</small>
                      </div>
                      {word.tier ? (
                        <em>
                          {wordRewardStatus(word)}
                        </em>
                      ) : null}
                    </article>
                  ))}
                </div>
              </SummaryBlock>
            ) : null}

            {runner.summary.earnedItems.length > 0 ? (
              <SummaryBlock title={STRINGS.adventure.earnedItem}>
                <div className={styles.summaryItemGrid}>
                  {runner.summary.earnedItems.map((item) => (
                    <article className={styles.summaryItemCard} key={item.slug ?? item.name}>
                      <span>{item.emoji}</span>
                      <div>
                        <strong>{item.name}</strong>
                        <small>{formatItemRarity(item.rarity)}</small>
                      </div>
                    </article>
                  ))}
                </div>
              </SummaryBlock>
            ) : null}
          </div>
          <div className={styles.summaryFooter}>
            {isExhausted ? (
              <>
                <Link className={styles.summaryFooterLink} href={APP_ROUTES.adventureMochila}>{STRINGS.adventure.heroOpenInventory}</Link>
                <button onClick={props.onBack} type="button">{STRINGS.adventure.heroExitSection}</button>
              </>
            ) : (
              <button onClick={runner.completeSummary} type="button">{retryRequired ? STRINGS.actions.retry : STRINGS.actions.continue}</button>
            )}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.page} style={props.style}>
      <header className={styles.topbar}>
        <button aria-label={STRINGS.actions.back} onClick={props.onBack} type="button">
          <ChevronLeft size={16} />
        </button>
        <div className={styles.headerCenter}>
          {headerSceneContext ? <span className={styles.scenePill}>{headerSceneContext}</span> : null}
          {props.heroStatus ? <HeroStatusHud preview={runner.hpPreview} status={props.heroStatus} /> : null}
        </div>
        <div className={styles.headerActions}>
          <strong className={styles.sectionCounter}>S{props.sectionNumber}/{props.totalSections}</strong>
          {props.section.recap ? (
            <button aria-label={STRINGS.adventure.recapButton} className={styles.recapButton} onClick={() => setRecapOpen(true)} type="button">
              <History size={12} />
              {STRINGS.adventure.recapButton}
            </button>
          ) : null}
        </div>
      </header>

      <section className={styles.chat}>
        {runner.entries.map((entry) => (
          <ChatEntryView
            entry={entry}
            key={entry.id}
            langCode={props.langCode}
            onCharacterOpen={openCharacter}
          />
        ))}
        <div ref={chatEndRef} />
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

      {(!sceneEntry && runner.phase !== "choosing" && runner.phase !== "input" && runner.phase !== "summary") && (
        <section className={styles.footer}>
          <button
            onClick={(runner.phase === "tap" || runner.phase === "readyComplete") ? continueStep : undefined}
            disabled={runner.phase !== "tap" && runner.phase !== "readyComplete"}
            type="button"
          >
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
        <section aria-modal="true" className={styles.recapOverlay} role="dialog">
          <div className={styles.recapScroll}>
            <p className={styles.recapEyebrow}>{STRINGS.adventure.recapTitle}</p>
            <div className={styles.recapStory}>
              {props.section.recap.story.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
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
          <div className={styles.recapFooter}>
            <button className={styles.recapCloseButton} onClick={() => setRecapOpen(false)} type="button">{STRINGS.adventure.recapClose}</button>
          </div>
        </section>
      ) : null}
      {selectedCharacter ? (
        <AdventureCharacterModal
          character={selectedCharacter}
          langCode={props.langCode}
          onClose={() => setSelectedCharacter(null)}
        />
      ) : null}
      {runner.hpPreview?.isProjectedExhausted ? (
        <section aria-modal="true" className={styles.exhaustedSheetBackdrop} role="dialog">
          <div className={styles.exhaustedSheet}>
            <h2>{STRINGS.adventure.heroExhaustedTitle}</h2>
            <p>{props.heroStatus ? STRINGS.adventure.heroExhaustedDetail(props.heroStatus.passive_recovery_amount, props.heroStatus.passive_recovery_hours) : STRINGS.adventure.heroHpLost}</p>
            {props.heroStatus?.next_passive_recovery_at ? (
              <span>{STRINGS.adventure.heroNextRecovery(formatRecoveryLabel(props.heroStatus.next_passive_recovery_at))}</span>
            ) : null}
            <div className={styles.exhaustedSheetActions}>
              <Link href={APP_ROUTES.adventureMochila}>{STRINGS.adventure.heroOpenInventory}</Link>
              <button onClick={props.onBack} type="button">{STRINGS.adventure.heroExitSection}</button>
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}

function HeroStatusHud({ preview, status }: { preview: ReturnType<typeof useAdventureSectionRunner>["hpPreview"]; status: AdventureHeroStatus }) {
  const hpCurrent = preview?.projectedHp ?? status.hp_current;
  const hpMax = status.hp_max;
  const hpPct = Math.min(100, Math.max(0, Math.round((hpCurrent / Math.max(1, hpMax)) * 100)));
  return (
    <div className={`${styles.heroHud} ${preview?.isProjectedExhausted ? styles.heroHudDanger : ""}`}>
      <strong>{STRINGS.adventure.heroXpProgress(hpCurrent, hpMax)} HP</strong>
      <i><b style={{ width: `${hpPct}%` }} /></i>
      {preview && preview.pendingLoss > 0 ? <em>-{preview.pendingLoss} HP</em> : null}
    </div>
  );
}

function SummaryBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.summaryBlock}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function formatItemRarity(rarity: string) {
  const labels = STRINGS.adventure.itemRarity as Record<string, string>;
  return labels[rarity] ?? rarity;
}

function SceneOverlay({ text, onContinue }: { text: string; onContinue: () => void }) {
  const scene = splitSceneText(text);
  const context = formatSceneContext(text);

  return (
    <button className={styles.sceneOverlay} onClick={onContinue} type="button">
      <strong>{context}</strong>
      <em>{STRINGS.adventure.tapToContinue} {CONTINUE_MARK}</em>
    </button>
  );
}

function HeroRewardCard({ reward }: { reward: HeroReward }) {
  const xpCurrent = Math.max(0, reward.xp_total - reward.xp_current_level);
  const xpTotal = reward.xp_next_level ? Math.max(1, reward.xp_next_level - reward.xp_current_level) : Math.max(1, reward.xp_total);
  const xpPct = Math.min(100, Math.max(0, Math.round((xpCurrent / xpTotal) * 100)));
  const hpPct = Math.min(100, Math.max(0, Math.round((reward.hp_current / Math.max(1, reward.hp_max)) * 100)));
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
    <article className={`${styles.heroRewardCard} ${reward.level_up ? styles.heroRewardLevelUp : ""}`}>
      <div className={styles.heroRewardBadge}>
        <Trophy size={22} />
      </div>
      <div className={styles.heroRewardBody}>
        <div className={styles.heroRewardTopline}>
          <span>{rewardTitle}</span>
          <strong>{rewardValue}</strong>
        </div>
        <div className={styles.heroRewardBars}>
          <div>
            <span>{STRINGS.adventure.heroSkillLevel(reward.level)}</span>
            <small>{STRINGS.adventure.heroXpProgress(xpCurrent, xpTotal)}</small>
            <i><b style={{ width: `${xpPct}%` }} /></i>
          </div>
          <div className={styles.heroRewardHp}>
            <span>{STRINGS.adventure.heroHp}</span>
            <small>{STRINGS.adventure.heroXpProgress(reward.hp_current, reward.hp_max)}</small>
            <i><b style={{ width: `${hpPct}%` }} /></i>
          </div>
        </div>
      </div>
    </article>
  );
}

function GradeCard({ result }: { result: AdventureSectionResult }) {
  const theme = getMissionGradeTheme(result.grade);
  const style = {
    "--grade-bg": theme.bg,
    "--grade-border": theme.border,
    "--grade-text": theme.text,
    "--grade-accent": theme.accent,
    "--grade-soft": theme.soft,
    "--grade-glow": theme.glow,
  } as CSSProperties;

  return (
    <article className={styles.gradeCard} style={style}>
      <div className={styles.gradeBadge}>{result.grade}</div>
      <div className={styles.gradeBody}>
        <span>{STRINGS.adventure.sectionGradeLabel}</span>
        <strong>{STRINGS.adventure.scoreLabel(result.score)}</strong>
        <small>
          {STRINGS.adventure.questionCountLabel(result.question_count)}
          {TEXT_SEPARATOR}
          {STRINGS.adventure.maxMistakeStreakLabel(result.max_consecutive_mistakes)}
        </small>
      </div>
    </article>
  );
}

function PhaseGradeCard({ grade }: { grade: MissionGradeKey }) {
  const theme = getMissionGradeTheme(grade);
  const style = {
    "--grade-bg": theme.bg,
    "--grade-border": theme.border,
    "--grade-text": theme.text,
    "--grade-accent": theme.accent,
    "--grade-soft": theme.soft,
    "--grade-glow": theme.glow,
  } as CSSProperties;

  return (
    <article className={styles.phaseGradeCard} style={style}>
      <span>{STRINGS.adventure.phaseGradeLabel}</span>
      <strong>{grade}</strong>
    </article>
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
  if (entry.kind === "scene") return null;

  if (entry.kind === "narrative") {
    return (
      <article className={styles.narrative}>
        {entry.text.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </article>
    );
  }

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
      <div className={styles.npcWrapper}>
        <button
          className={styles.avatarButton}
          onClick={() => onCharacterOpen(entry.npc)}
          type="button"
          aria-label={entry.npc}
        >
          <CharacterAvatar emoji="" langCode={langCode} name={entry.npc} size={36} slug={avatar?.slug} />
        </button>
        <div className={styles.npcBody}>
          {entry.isNew && (
            <span className={styles.newBadge}>
              ✦ {STRINGS.adventure.newCharacterLabel}
            </span>
          )}
          <strong className={styles.npcName}>{entry.npc}</strong>
          <article className={styles.npcBubble}>
            <p>{entry.line}</p>
            {entry.translation && (
              <span className={styles.translationLine}>
                <span className={styles.translationPrefix}>∿</span>
                {entry.translation}
              </span>
            )}
          </article>
        </div>
      </div>
    );
  }

  if (entry.kind === "player" || entry.kind === "answer") {
    const isAnswer = entry.kind === "answer";
    const correct = isAnswer ? entry.correct : undefined;
    const rewards = isAnswer ? entry.rewards : [];
    const correctText = isAnswer ? entry.correctText : undefined;
    const hpLoss = isAnswer ? entry.hpLoss ?? 0 : 0;
    const hasFeedbackBadges = Boolean((rewards && rewards.length > 0) || hpLoss > 0);

    let bubbleClass = styles.playerBubble;
    if (isAnswer) {
      bubbleClass = correct ? styles.correctBubble : styles.wrongBubble;
    }

    return (
      <div className={styles.playerWrapper}>
        <article className={bubbleClass}>
          <p>{entry.text}</p>
          {!correct && correctText && (
            <span className={styles.correctAnswerHint}>
              {STRINGS.adventure.answerCorrect(correctText)}
            </span>
          )}
        </article>
        <div className={styles.playerMeta}>
          {hasFeedbackBadges && (
            <div className={styles.rewardStack}>
              {rewards?.map((reward) => (
                <span className={reward.isItem ? styles.itemReward : `${styles.rewardBadge} ${wordTierClass(reward.tier)}`} key={reward.id}>
                  {reward.emoji ? <b>{reward.emoji}</b> : null}
                  <span className={styles.rewardTextContainer}>
                    {reward.isItem && reward.title ? (
                      <>
                        <small>{reward.text}</small>
                        <strong>{reward.title}</strong>
                      </>
                    ) : (
                      <>
                        {reward.text}
                        {reward.tier ? <small>{wordRewardStatus(reward)}</small> : null}
                      </>
                    )}
                  </span>
                </span>
              ))}
              {hpLoss > 0 && (
                <span className={styles.hpLossBadge}>
                  -{hpLoss} HP
                </span>
              )}
            </div>
          )}
          <div className={styles.playerLetterBadge}>
            {entry.label}
          </div>
        </div>
      </div>
    );
  }

  if (entry.kind === "wrong_hint") {
    return (
      <article className={styles.wrongHint}>
        <span>{STRINGS.adventure.correctFormLabel}: </span>
        <strong>{entry.correctText}</strong>
      </article>
    );
  }

  if (entry.kind === "pattern") {
    return (
      <article className={styles.pattern}>
        <div className={styles.patternHeader}>
          <p className={styles.patternLabel}>{STRINGS.adventure.grammarLabel}</p>
          <div className={styles.patternParts}>
            {entry.parts.map((part, i) => (
              <span
                key={i}
                className={part.isKey ? styles.patternKey : styles.patternPartText}
              >
                {part.text}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.patternExampleBlock}>
          <p className={styles.patternExample}>{entry.example}</p>
          <p className={styles.patternTranslation}>{entry.translation}</p>
        </div>
        <div className={styles.patternNoteBlock}>
          <Lightbulb size={14} className={styles.patternNoteIcon} />
          <span>{entry.note}</span>
        </div>
      </article>
    );
  }

  if (entry.kind === "reveal") {
    return (
      <article className={styles.reveal}>
        <div className={styles.revealHeader}>
          <div>
            <strong className={styles.revealPhrase}>{entry.phrase}</strong>
            <span className={styles.revealMeaning}>{entry.meaning}</span>
          </div>
        </div>
        {entry.note ? (
          <div className={styles.revealNotePanel}>
            <Lightbulb size={14} />
            <span>{entry.note}</span>
          </div>
        ) : null}
        {entry.note && <span className={styles.revealNote}>💡 {entry.note}</span>}
      </article>
    );
  }

  if (entry.kind === "vocab_list") {
    return (
      <div className={styles.vocab}>
        <div className={styles.vocabHeader}>
          <span>{STRINGS.adventure.importantWordsTitle}</span>
        </div>
        {entry.items.map(({ target, native }) => (
          <div key={target} className={styles.vocabItem}>
            <span className={styles.vocabTarget}>{target}</span>
            <ArrowRight className={styles.vocabArrow} size={15} />
            <span className={styles.vocabNative}>{native}</span>
          </div>
        ))}
      </div>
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
  style,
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
  style: CSSProperties;
}) {
  return (
    <main className={`${styles.complete} ${styles[`complete-${stage}`]}`} style={style}>
      {stage === "trophy" && (
        <>
          <div className={styles.trophyBadge}><Trophy size={42} /></div>
          <p>{STRINGS.adventure.phaseCompleted}</p>
          <h1>{STRINGS.adventure.phaseLabel(phaseNumber)}</h1>
          {phaseGrade ? <PhaseGradeCard grade={phaseGrade} /> : null}
          {earnedChest ? (
            <div className={styles.completionSummaryGrid}>
              <span>{earnedChest.phase_score}%</span>
              <span>{STRINGS.adventure.chestTitle(earnedChest.chest_tier)}</span>
              {earnedChestsCount > 1 ? <span>x{earnedChestsCount}</span> : null}
            </div>
          ) : null}
          <div className={styles.stars}>
            {[1, 2, 3].map((star) => <Star fill="currentColor" key={star} size={30} />)}
          </div>
          {heroReward ? <HeroRewardCard reward={heroReward} /> : null}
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
              {earnedChestsCount > 1 ? <span>x{earnedChestsCount}</span> : null}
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

