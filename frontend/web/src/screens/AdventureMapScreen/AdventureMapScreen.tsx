"use client";

import { authService, getAdventureColors, getAdventureThemeVars, STRINGS, useActiveGoal } from "@linguaflow/shared-core";
import type { ApiAdventureChapter, ApiAdventurePhase } from "@linguaflow/shared-core";
import { getAdventurePhaseStartSectionIndex, useAdventureChapters } from "@linguaflow/shared-core/hooks/adventure";
import { BookOpen, CheckCircle2, Lock, Skull, Star, Swords } from "lucide-react";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { AdventureModuleShell } from "@/src/components/features/adventure";
import { AdventureChapterRunnerExperience } from "@/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen";
import styles from "./AdventureMapScreen.module.css";

const WINDING: Array<{ x: number; y: number }> = [
  { x: 50, y: 70 }, { x: 65, y: 155 }, { x: 78, y: 240 }, { x: 82, y: 325 }, { x: 72, y: 408 },
  { x: 55, y: 493 }, { x: 38, y: 578 }, { x: 24, y: 663 }, { x: 18, y: 748 }, { x: 22, y: 833 },
  { x: 34, y: 918 }, { x: 48, y: 1003 }, { x: 62, y: 1088 }, { x: 76, y: 1173 }, { x: 80, y: 1258 },
  { x: 70, y: 1340 }, { x: 55, y: 1420 }, { x: 40, y: 1500 }, { x: 26, y: 1580 }, { x: 20, y: 1660 },
  { x: 28, y: 1740 }, { x: 40, y: 1820 }, { x: 50, y: 1900 }, { x: 50, y: 1980 }, { x: 50, y: 2050 },
];

const PATH_D =
  "M50,70 " +
  "C50,112 65,112 65,155 C65,197 78,197 78,240 C78,282 82,282 82,325 C82,366 72,366 72,408 " +
  "C72,450 55,450 55,493 C55,535 38,535 38,578 C38,620 24,620 24,663 C24,705 18,705 18,748 " +
  "C18,790 22,790 22,833 C22,875 34,875 34,918 C34,960 48,960 48,1003 C48,1045 62,1045 62,1088 " +
  "C62,1130 76,1130 76,1173 C76,1215 80,1215 80,1258 C80,1299 70,1299 70,1340 " +
  "C70,1380 55,1380 55,1420 C55,1460 40,1460 40,1500 C40,1540 26,1540 26,1580 C26,1620 20,1620 20,1660 " +
  "C20,1700 28,1700 28,1740 C28,1780 40,1780 40,1820 C40,1860 50,1860 50,1900 " +
  "C50,1940 50,1940 50,1980 C50,2015 50,2015 50,2050";

const SEASON_HEIGHT = 2120;

export function AdventureMapScreen() {
  const { goal, isLoading: goalLoading } = useActiveGoal();
  const langCode = goal?.target_language?.code ?? "ES";
  const sourceLangCode = goal?.source_language?.code ?? "PT";
  const { chapters, isLoading, error, jumpToPhase, refresh } = useAdventureChapters(langCode);
  const colors = getAdventureColors(langCode, "dark");
  const themeStyle = getAdventureThemeVars(colors) as CSSProperties;
  const [entry, setEntry] = useState<{ chapter: ApiAdventureChapter; phase: ApiAdventurePhase; rect: DOMRect | null } | null>(null);
  const [runnerEntry, setRunnerEntry] = useState<{ chapter: ApiAdventureChapter; phase: ApiAdventurePhase; startSectionIndex: number } | null>(null);
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    let cancelled = false;
    authService.me()
      .then((user) => {
        if (!cancelled) setFirstName((user.first_name || user.username || "").trim().split(/\s+/)[0] ?? "");
      })
      .catch(() => {
        if (!cancelled) setFirstName("");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (goalLoading && !goal) return <State message={STRINGS.adventure.loading} style={themeStyle} />;
  if (isLoading) return <State message={STRINGS.adventure.loading} style={themeStyle} />;
  if (error) return <State message={error} style={themeStyle} />;
  if (chapters.length === 0) return <State message={STRINGS.adventure.empty} style={themeStyle} />;

  if (runnerEntry) {
    return (
      <AdventureModuleShell activeTab="map" chapters={chapters} langCode={langCode} onDevJump={jumpToPhase} runnerActive>
        <AdventureChapterRunnerExperience
          phaseId={runnerEntry.phase.id}
          phaseNumber={runnerEntry.phase.number}
          keyWords={runnerEntry.phase.key_words}
          startSectionIndex={runnerEntry.startSectionIndex}
          langCode={langCode}
          sourceLangCode={sourceLangCode}
          firstName={firstName}
          onBack={() => setRunnerEntry(null)}
          onExit={() => {
            setRunnerEntry(null);
            void refresh();
          }}
        />
      </AdventureModuleShell>
    );
  }

  return (
    <AdventureModuleShell activeTab="map" chapters={chapters} langCode={langCode} onDevJump={jumpToPhase}>
      <section className={styles.mapViewport}>
        <section className={styles.mapShell}>
          {chapters.map((chapter, index) => (
            <div key={chapter.id}>
              <SeasonMap
                chapter={chapter}
                colors={colors}
                isUnlocked={index === 0 || chapters[index - 1].phases.every((phase) => phase.is_completed)}
                onEntryOpen={(phase, rect) => setEntry({ chapter, phase, rect })}
              />
              {index < chapters.length - 1 ? <SeasonDivider index={index} /> : null}
            </div>
          ))}
        </section>
        {entry ? (
          <PhaseEntryCard
            phase={entry.phase}
            rect={entry.rect}
            onClose={() => setEntry(null)}
            onStart={(startSectionIndex) => {
              setRunnerEntry({ chapter: entry.chapter, phase: entry.phase, startSectionIndex });
              setEntry(null);
            }}
          />
        ) : null}
      </section>
    </AdventureModuleShell>
  );
}

function SeasonMap({
  chapter,
  colors,
  isUnlocked,
  onEntryOpen,
}: {
  chapter: ApiAdventureChapter;
  colors: ReturnType<typeof getAdventureColors>;
  isUnlocked: boolean;
  onEntryOpen: (phase: ApiAdventurePhase, rect: DOMRect | null) => void;
}) {
  const currentPhase = chapter.progress?.current_phase ?? 1;
  const completed = chapter.phases.filter((phase) => phase.is_completed).length;

  return (
    <section className={styles.season}>
      <header className={styles.seasonHeader}>
        <div>
          <span className={styles.levelBadge}>{chapter.level}</span>
          {chapter.subtitle ? <small>{chapter.subtitle}</small> : null}
        </div>
        <h1>{chapter.title}</h1>
        <p>{isUnlocked ? STRINGS.adventure.phasesCompleted(completed, chapter.phases.length) : STRINGS.adventure.lockedLabel}</p>
      </header>

      <div className={styles.winding} style={{ height: SEASON_HEIGHT }}>
        <svg className={styles.path} height={SEASON_HEIGHT} preserveAspectRatio="none" viewBox={`0 0 100 ${SEASON_HEIGHT}`} width="100%">
          <path d={PATH_D} fill="none" opacity="0.24" stroke={colors.pathColor} strokeWidth="3.2" />
          <path d={PATH_D} fill="none" opacity="0.5" stroke={colors.pathColor} strokeWidth="2" />
          <path d={PATH_D} fill="none" opacity="0.35" stroke={colors.goldAccent} strokeDasharray="5,8" strokeWidth="0.7" />
        </svg>

        {chapter.phases.map((phase, index) => {
          const position = WINDING[index] ?? { x: 50, y: 70 + index * 82 };
          const status = getPhaseStatus(phase, currentPhase, isUnlocked);
          return (
            <PhaseNode
              chapter={chapter}
              colors={colors}
              key={phase.id}
              phase={phase}
              position={position}
              status={status}
              onEntryOpen={(rect) => onEntryOpen(phase, rect)}
            />
          );
        })}
      </div>
    </section>
  );
}

function PhaseNode({
  chapter,
  colors,
  phase,
  position,
  status,
  onEntryOpen,
}: {
  chapter: ApiAdventureChapter;
  colors: ReturnType<typeof getAdventureColors>;
  phase: ApiAdventurePhase;
  position: { x: number; y: number };
  status: "completed" | "current" | "locked";
  onEntryOpen: (rect: DOMRect | null) => void;
}) {
  const isBoss = phase.is_boss;
  const isReview = phase.phase_type === "review";
  const isCurrent = status === "current";
  const size = isBoss ? 64 : 54;
  const sectionTotal = phase.section_count ?? 6;
  const completedSections = phase.completed_sections ?? 0;
  const style = {
    "--node-x": `${position.x}%`,
    "--node-y": `${position.y}px`,
    "--node-size": `${size}px`,
  } as CSSProperties;

  const inner = (
    <>
      {isCurrent ? <ProgressRing completed={completedSections} size={size + 20} total={sectionTotal} /> : null}
      <span className={getNodeClass(status, isBoss, isReview)}>
        {status === "completed" ? <CheckCircle2 size={isBoss ? 24 : 20} /> : null}
        {status === "locked" ? <Lock size={isBoss ? 22 : 17} /> : null}
        {status === "current" && isBoss ? <Skull size={22} /> : null}
        {status === "current" && isReview ? <BookOpen size={17} /> : null}
        {status === "current" && !isBoss && !isReview ? (
          <strong>
            <small>{STRINGS.adventure.dayShort}</small>
            {phase.number}
          </strong>
        ) : null}
      </span>
      {status === "completed" && !isBoss ? <Stars score={phase.score ?? 0} total={phase.phrase_count || 1} color={colors.goldAccent} /> : null}
    </>
  );

  if (status === "locked") {
    return <div className={styles.phaseNodeWrap} style={style}>{inner}</div>;
  }

  return (
    <button
      className={styles.phaseNodeWrap}
      onClick={(event) => onEntryOpen(event.currentTarget.getBoundingClientRect())}
      style={style}
      type="button"
    >
      {inner}
    </button>
  );
}

function PhaseEntryCard({
  onClose,
  onStart,
  phase,
  rect,
}: {
  onClose: () => void;
  onStart: (startSectionIndex: number) => void;
  phase: ApiAdventurePhase;
  rect: DOMRect | null;
}) {
  const sectionIndex = getAdventurePhaseStartSectionIndex(phase);
  const cardWidth = Math.min(272, typeof window === "undefined" ? 272 : window.innerWidth - 32);
  const centerX = rect ? rect.left + rect.width / 2 : (typeof window === "undefined" ? 160 : window.innerWidth / 2);
  const left = Math.max(16, Math.min(centerX - cardWidth / 2, (typeof window === "undefined" ? 320 : window.innerWidth) - cardWidth - 16));
  const isBoss = phase.is_boss;
  const nodeSize = isBoss ? 64 : 54;
  const top = rect ? rect.top + nodeSize + 12 : 120;
  const arrowLeft = Math.max(16, Math.min(centerX - left, cardWidth - 16));
  const sectionLabel = STRINGS.adventure.sectionLabel((phase.completed_sections ?? 0) + 1, phase.section_count ?? 6);

  return (
    <div className={styles.entryOverlay} onClick={onClose}>
      <article className={styles.entryCard} onClick={(event) => event.stopPropagation()} style={{ left, top, width: cardWidth }}>
        <span className={styles.entryArrow} style={{ left: arrowLeft }} />
        <div className={styles.entryTop}>
          <p>{isBoss ? STRINGS.adventure.bossLabel : phase.phase_type === "review" ? STRINGS.adventure.reviewLabel : sectionLabel}</p>
          {!isBoss ? <span>{STRINGS.adventure.dayShort} {phase.number}</span> : null}
        </div>
        <h2>{phase.title}</h2>
        <button className={styles.entryStart} onClick={() => onStart(sectionIndex)} type="button">
          {isBoss ? <Skull size={15} /> : <Swords size={15} />}
          {isBoss ? STRINGS.adventure.phaseStartBoss : phase.phase_type === "review" ? STRINGS.adventure.phaseStartReview : STRINGS.adventure.phaseStart}
        </button>
      </article>
    </div>
  );
}

function ProgressRing({ completed, total, size }: { completed: number; total: number; size: number }) {
  const radius = size / 2 - 4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(1, completed / Math.max(total, 1)));

  return (
    <svg className={styles.progressRing} height={size} viewBox={`0 0 ${size} ${size}`} width={size}>
      <circle cx={size / 2} cy={size / 2} fill="none" r={radius} />
      <circle cx={size / 2} cy={size / 2} fill="none" r={radius} strokeDasharray={circumference} strokeDashoffset={offset} />
    </svg>
  );
}

function Stars({ score, total, color }: { score: number; total: number; color: string }) {
  const count = Math.max(1, Math.ceil((score / Math.max(total, 1)) * 3));
  return (
    <span className={styles.stars}>
      {[1, 2, 3].map((item) => <Star fill={item <= count ? color : "none"} key={item} size={8} stroke={color} />)}
    </span>
  );
}

function State({ message, style }: { message: string; style: CSSProperties }) {
  return (
    <main className={styles.page} style={style}>
      <p className={styles.state}>{message}</p>
    </main>
  );
}

function getPhaseStatus(phase: ApiAdventurePhase, currentPhase: number, chapterUnlocked: boolean) {
  if (!chapterUnlocked) return "locked";
  if (phase.is_completed) return "completed";
  if (phase.number === currentPhase) return "current";
  return "locked";
}

function getNodeClass(status: "completed" | "current" | "locked", isBoss: boolean, isReview: boolean) {
  return [
    styles.phaseNode,
    status === "completed" ? styles.completedNode : "",
    status === "locked" ? styles.lockedNode : "",
    status === "current" ? styles.currentNode : "",
    isBoss ? styles.bossNode : "",
    isReview ? styles.reviewNode : "",
  ].filter(Boolean).join(" ");
}

function getStatusLabel(status: "completed" | "current" | "locked", phase: ApiAdventurePhase) {
  if (status === "completed") return STRINGS.adventure.completedLabel;
  if (status === "locked") return STRINGS.adventure.lockedLabel;
  if (phase.is_boss) return STRINGS.adventure.phaseStartBoss;
  if (phase.phase_type === "review") return STRINGS.adventure.phaseStartReview;
  return STRINGS.adventure.sectionLabel((phase.completed_sections ?? 0) + 1, phase.section_count ?? 6);
}

function SeasonDivider({ index }: { index: number }) {
  const variant = index % 4;
  return (
    <div className={styles.seasonDivider} aria-hidden="true">
      {variant === 0 ? (
        <svg viewBox="0 0 200 80">
          <path d="M30 78 L30 35 Q100 2 170 35 L170 78" />
          <path d="M20 78 H180 M30 55 H170" />
        </svg>
      ) : variant === 1 ? (
        <svg viewBox="0 0 200 80">
          <path d="M50 78 L44 12 L56 12 Z M100 78 L92 5 L108 5 Z M150 78 L144 14 L156 14 Z" />
        </svg>
      ) : variant === 2 ? (
        <svg viewBox="0 0 200 80">
          <path d="M85 8 H115 M85 8 L80 8 Q60 22 65 50 Q68 66 82 74 H118 Q132 66 135 50 Q140 22 120 8 L115 8" />
          <path d="M80 22 Q62 34 65 50 M120 22 Q138 34 135 50" />
        </svg>
      ) : (
        <svg viewBox="0 0 200 80">
          <path d="M82 4 H118 V12 H112 V62 H120 V70 H116 V76 H84 V70 H80 V62 H88 V12 H82 Z" />
        </svg>
      )}
    </div>
  );
}


