"use client";

import { getAdventureColors, getAdventureThemeVars, ROUTES, STRINGS, useActiveGoal } from "@linguaflow/shared-core";
import type { ApiAdventureChapter, ApiAdventurePhase } from "@linguaflow/shared-core";
import { useAdventureChapters } from "@linguaflow/shared-core/hooks/adventure";
import { ArrowRight, BookOpen, Lock, Skull, Swords } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { LangFlag } from "@/src/components/shared";
import { AdventureTransitionLink } from "@/src/components/features/adventure";
import styles from "./AdventureScreen.module.css";

export function AdventureScreen() {
  const { goal, isLoading: goalLoading } = useActiveGoal();
  const langCode = goal?.target_language?.code ?? "ES";
  const { chapters, isLoading, error } = useAdventureChapters(langCode);
  const colors = getAdventureColors(langCode, "dark");
  const themeStyle = getAdventureThemeVars(colors) as CSSProperties;

  if (goalLoading && !goal) return <State message={STRINGS.adventure.loading} style={themeStyle} />;
  if (isLoading) return <State message={STRINGS.adventure.loading} style={themeStyle} />;
  if (error) return <State message={error} style={themeStyle} />;
  if (chapters.length === 0) return <State message={STRINGS.adventure.empty} style={themeStyle} />;

  const totalPhases = chapters.reduce((sum, chapter) => sum + chapter.phases.length, 0);
  const completedPhases = chapters.reduce((sum, chapter) => sum + chapter.phases.filter((phase) => phase.is_completed).length, 0);
  const progressPct = Math.round((completedPhases / Math.max(totalPhases, 1)) * 100);
  const activeChapter = getActiveChapter(chapters);
  const activePhase = getActivePhase(activeChapter);

  return (
    <main className={styles.page} style={themeStyle}>
      <div className={styles.ambient} />
      <section className={styles.world}>
        <aside className={styles.heroPanel}>
          <div className={styles.langRow}>
            <LangFlag code={langCode} size="sm" />
            <span>{activeChapter.level}</span>
          </div>

          <p className={styles.eyebrow}>{STRINGS.adventure.title}</p>
          <h1>{activeChapter.title}</h1>

          <div className={styles.progressBlock}>
            <div>
              <span>{STRINGS.adventure.heroEyebrow}</span>
              <strong>{completedPhases}/{totalPhases}</strong>
            </div>
            <i><b style={{ width: `${progressPct || 2}%` }} /></i>
          </div>

          {activePhase ? <ActivePhaseCard phase={activePhase} /> : null}

          <AdventureTransitionLink
            className={styles.primaryAction}
            href={ROUTES.adventureMap}
            langCode={langCode}
            subtitle={`${activeChapter.level} - ${STRINGS.adventure.title}`}
            title={activeChapter.title}
          >
            {completedPhases > 0 ? STRINGS.home.continueAdventure : STRINGS.adventure.openMap}
            <ArrowRight size={18} />
          </AdventureTransitionLink>
        </aside>

        <section className={styles.seasonPanel}>
          <div className={styles.seasonList}>
            {chapters.map((chapter, index) => {
              const done = chapter.phases.filter((phase) => phase.is_completed).length;
              const unlocked = index === 0 || chapters[index - 1].phases.every((phase) => phase.is_completed);
              const current = chapter.id === activeChapter.id;
              return (
                <Link
                  aria-disabled={!unlocked}
                  className={`${styles.seasonRow} ${current ? styles.currentSeason : ""} ${!unlocked ? styles.lockedSeason : ""}`}
                  href={unlocked ? ROUTES.adventureMap : ROUTES.adventure}
                  key={chapter.id}
                >
                  <span>{chapter.level}</span>
                  <div>
                    <strong>{chapter.title}</strong>
                    <i>
                      {chapter.phases.map((phase) => <b className={phase.is_completed ? styles.phaseDone : ""} key={phase.id} />)}
                    </i>
                  </div>
                  {unlocked ? <em>{done}/{chapter.phases.length}</em> : <Lock size={14} />}
                </Link>
              );
            })}
          </div>
        </section>
      </section>
    </main>
  );
}

function ActivePhaseCard({ phase }: { phase: ApiAdventurePhase }) {
  const isBoss = phase.is_boss;
  const isReview = phase.phase_type === "review";
  return (
    <article className={styles.activePhase}>
      <span>{isBoss ? <Skull size={15} /> : isReview ? <BookOpen size={15} /> : <Swords size={15} />}</span>
      <div>
        <small>{isBoss ? STRINGS.adventure.bossLabel : isReview ? STRINGS.adventure.reviewLabel : STRINGS.adventure.currentLabel}</small>
        <strong>{phase.title}</strong>
        <em>{STRINGS.adventure.sectionLabel((phase.completed_sections ?? 0) + 1, phase.section_count ?? 6)}</em>
      </div>
    </article>
  );
}

function State({ message, style }: { message: string; style: CSSProperties }) {
  return (
    <main className={styles.page} style={style}>
      <p className={styles.state}>{message}</p>
    </main>
  );
}

function getActiveChapter(chapters: ApiAdventureChapter[]) {
  return chapters.find((chapter) => chapter.progress && !chapter.phases.every((phase) => phase.is_completed)) ?? chapters[0];
}

function getActivePhase(chapter: ApiAdventureChapter) {
  const currentPhase = chapter.progress?.current_phase ?? 1;
  return chapter.phases.find((phase) => phase.number === currentPhase && !phase.is_completed) ?? chapter.phases.find((phase) => !phase.is_completed) ?? chapter.phases[0];
}
