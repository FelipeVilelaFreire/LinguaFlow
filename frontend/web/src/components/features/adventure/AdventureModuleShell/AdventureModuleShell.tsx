"use client";

import {
  getAdventureColors,
  getAdventureThemeVars,
  ROUTES,
  STRINGS,
} from "@linguaflow/shared-core";
import type { ApiAdventureChapter } from "@linguaflow/shared-core";
import { Backpack, BookOpen, ChevronLeft, Gift, Map, Moon, Shield, Sun, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { useMemo, useState } from "react";
import { LangFlag } from "@/src/components/shared";
import { DevJumpToPhaseModal } from "../DevJumpToPhaseModal";
import styles from "./AdventureModuleShell.module.css";

export type AdventureModuleTab = "map" | "inventory" | "chests" | "words" | "characters" | "hero";

const TABS: Array<{ id: AdventureModuleTab; href: string; label: string; icon: LucideIcon }> = [
  { id: "map", href: ROUTES.adventureMap, label: STRINGS.adventure.mapTitle, icon: Map },
  { id: "inventory", href: ROUTES.adventureMochila, label: STRINGS.adventure.inventory, icon: Backpack },
  { id: "chests", href: ROUTES.adventureBaus, label: STRINGS.adventure.chests, icon: Gift },
  { id: "words", href: ROUTES.adventurePalavras, label: STRINGS.adventure.words, icon: BookOpen },
  { id: "characters", href: ROUTES.adventurePersonagens, label: STRINGS.adventure.characters, icon: Users },
  { id: "hero", href: ROUTES.adventureHeroi, label: STRINGS.adventure.hero, icon: Shield },
];

export function AdventureModuleShell({
  activeTab,
  children,
  chapters,
  hideMobileChrome,
  langCode,
  onDevJump,
  runnerActive,
  visibleTabs,
}: {
  activeTab: AdventureModuleTab;
  children: ReactNode;
  chapters: ApiAdventureChapter[];
  hideMobileChrome?: boolean;
  langCode: string;
  onDevJump?: (chapterSlug: string, phaseNumber: number, sectionNumber: number) => Promise<void>;
  runnerActive?: boolean;
  visibleTabs?: AdventureModuleTab[];
}) {
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const [devModalOpen, setDevModalOpen] = useState(false);
  const colors = useMemo(() => getAdventureColors(langCode, themeMode), [langCode, themeMode]);
  const themeStyle = getAdventureThemeVars(colors) as CSSProperties;
  const totalPhases = chapters.reduce((sum, chapter) => sum + chapter.phases.length, 0);
  const completedPhases = chapters.reduce((sum, chapter) => sum + chapter.phases.filter((phase) => phase.is_completed).length, 0);
  const progressPct = Math.round((completedPhases / Math.max(totalPhases, 1)) * 100);
  const storyTitle = chapters[0]?.title ?? STRINGS.adventure.title;
  const storyLevel = chapters[0]?.level ?? "A1";
  const devEnabled = process.env.NODE_ENV === "development" && Boolean(onDevJump) && Boolean(chapters[0]);
  const tabs = visibleTabs ? TABS.filter((tab) => visibleTabs.includes(tab.id)) : TABS;

  return (
    <main className={`${styles.page} ${hideMobileChrome ? styles.hideMobileChrome : ""} ${runnerActive ? styles.runnerMode : ""}`} style={themeStyle}>
      <aside className={styles.rail}>
        <div className={styles.exitBlock}>
          <Link className={styles.exitButton} href={ROUTES.adventure}>
            <ChevronLeft size={15} />
            {STRINGS.adventure.exit}
          </Link>
        </div>

        <div className={styles.storyHeader}>
          <LangFlag code={langCode} size="sm" />
          <div>
            <p>{storyLevel} - {langCode}</p>
            <h2>{storyTitle}</h2>
          </div>
        </div>

        <div className={styles.progress}>
          <div>
            <p>{STRINGS.adventure.progress}</p>
            <strong>{completedPhases}/{totalPhases}</strong>
          </div>
          <i><b style={{ width: `${progressPct || 2}%` }} /></i>
        </div>

        <nav className={styles.nav} aria-label={STRINGS.adventure.title}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeTab;
            return (
              <Link className={active ? styles.activeItem : styles.item} href={tab.href} key={tab.id}>
                <Icon size={17} strokeWidth={active ? 2.5 : 1.8} />
                {tab.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.spacer} />

        <section className={styles.seasons}>
          <p>{STRINGS.adventure.seasonsLabel}</p>
          <div>
            {chapters.map((chapter, index) => {
              const done = chapter.phases.filter((phase) => phase.is_completed).length;
              const unlocked = index === 0 || chapters[index - 1].phases.every((phase) => phase.is_completed);
              const pct = Math.round((done / Math.max(chapter.phases.length, 1)) * 100);
              return (
                <article className={styles.seasonRow} key={chapter.id}>
                  <span className={unlocked ? styles.unlockedSeason : styles.lockedSeason}>{chapter.level}</span>
                  <i><b style={{ width: `${pct}%` }} /></i>
                  <small>{done}/{chapter.phases.length}</small>
                </article>
              );
            })}
          </div>
        </section>

        <button className={styles.themeToggle} onClick={() => setThemeMode((mode) => mode === "dark" ? "light" : "dark")} type="button">
          {themeMode === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          <span>{themeMode === "dark" ? STRINGS.adventure.dayMode : STRINGS.adventure.nightMode}</span>
        </button>

        {devEnabled ? (
          <div className={styles.devBlock}>
            <button className={styles.devButton} onClick={() => setDevModalOpen(true)} type="button">
              {STRINGS.adventure.devResetLabel}
            </button>
          </div>
        ) : null}
      </aside>

      <header className={styles.mobileHeader}>
        <Link className={styles.mobileExit} href={ROUTES.adventure}>
          <ChevronLeft size={15} />
          {STRINGS.adventure.exit}
        </Link>
        <div className={styles.mobileStory}>
          <LangFlag code={langCode} size="xs" />
          <span>
            <strong>{storyTitle}</strong>
            <small>{storyLevel} - {langCode}</small>
          </span>
        </div>
        <button className={styles.mobileTheme} onClick={() => setThemeMode((mode) => mode === "dark" ? "light" : "dark")} type="button">
          {themeMode === "dark" ? <Sun size={14} /> : <Moon size={14} />}
        </button>
        <div className={styles.mobileProgress}>
          <small>{STRINGS.adventure.progress}</small>
          <strong>{completedPhases}<span>/{totalPhases}</span></strong>
        </div>
      </header>

      <section className={styles.content}>{children}</section>

      <nav className={styles.mobileBottomNav} aria-label={STRINGS.adventure.title}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.id === activeTab;
          return (
            <Link className={active ? styles.activeBottomItem : styles.bottomItem} href={tab.href} key={tab.id}>
              <span><Icon size={20} strokeWidth={active ? 2.5 : 1.8} /></span>
              <small>{tab.label}</small>
            </Link>
          );
        })}
      </nav>

      {devEnabled && devModalOpen && chapters[0] ? (
        <DevJumpToPhaseModal
          phasesCount={chapters[0].phases.length}
          onClose={() => setDevModalOpen(false)}
          onConfirm={(phaseNumber, sectionNumber) => onDevJump!(chapters[0].slug, phaseNumber, sectionNumber)}
        />
      ) : null}
    </main>
  );
}
