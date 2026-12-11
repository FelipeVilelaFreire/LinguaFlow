"use client";

import type { CSSProperties } from "react";
import { Gift, Star, Trophy } from "lucide-react";
import { getMissionGradeTheme, STRINGS } from "@linguaflow/shared-core";
import type { HeroReward, MissionGradeKey } from "@linguaflow/shared-core";
import { HeroRewardCard } from "../AdventureChapterRunnerScreen";
import styles from "./CompletionStage.module.css";

const CHEST_TIER_CONFIG: Record<string, { dark: string; mid: string; light: string; border: string; glow: string }> = {
  comum: { dark: "#5b6573", mid: "#7f8a99", light: "#c7d2e1", border: "#c7d2e166", glow: "rgba(148, 163, 184, 0.25)" },
  raro: { dark: "#174f89", mid: "#256fb4", light: "#7dd3fc", border: "#7dd3fc78", glow: "rgba(96, 165, 250, 0.3)" },
  epico: { dark: "#55308f", mid: "#805ad5", light: "#d8b4fe", border: "#d8b4fe82", glow: "rgba(192, 132, 252, 0.35)" },
  lendario: { dark: "#925f12", mid: "#d48a13", light: "#fde68a", border: "#fde68a8c", glow: "rgba(251, 191, 36, 0.4)" },
  mitico: { dark: "#0f5f75", mid: "#0f9fba", light: "#99f6e4", border: "#99f6e48c", glow: "rgba(34, 211, 238, 0.45)" },
};

export interface CompletionStageProps {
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
}

export function CompletionStage({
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
}: CompletionStageProps) {
  return (
    <main className={`${styles.complete} ${styles[`complete-${stage}`]}`} style={style}>
      {stage === "trophy" && (
        <>
          <div className={styles.trophyBadge}><Trophy size={42} /></div>
          
          <div className={`${styles.staggerItem} ${styles['delay-1']} ${styles.titleContainer}`}>
            <p className={styles.completedSub}>{STRINGS.adventure.phaseCompleted}</p>
            <h1 className={styles.completedTitle}>{STRINGS.adventure.phaseLabel(phaseNumber)}</h1>
          </div>

          {phaseGrade ? (
            <div className={`${styles.staggerItem} ${styles['delay-2']}`}>
              <PhaseGradeCard grade={phaseGrade} />
            </div>
          ) : null}

          <div className={styles.stars}>
            {[1, 2, 3].map((star) => <Star fill="currentColor" key={star} size={30} />)}
          </div>

          {heroReward ? (
            <div className={`${styles.staggerItem} ${styles['delay-3']}`} style={{ width: "100%" }}>
              <HeroRewardCard reward={heroReward} />
            </div>
          ) : null}
        </>
      )}
      {stage === "words" && (
        <>
          <p>{STRINGS.adventure.practicedWords}</p>
          <div className={styles.wordReviewGrid}>{words.map((word) => <span key={word}>{word}</span>)}</div>
        </>
      )}
      {stage === "chest" && (() => {
        const tier = CHEST_TIER_CONFIG[earnedChest?.chest_tier ?? "comum"] || CHEST_TIER_CONFIG.comum;
        const chestStyle = {
          "--chest-dark": tier.dark,
          "--chest-mid": tier.mid,
          "--chest-light": tier.light,
          "--chest-border": tier.border,
          "--chest-glow": tier.glow,
        } as CSSProperties;
        return (
          <div className={styles.epicChestContainer} style={chestStyle}>
            <div className={styles.glowRing} />
            <div className={styles.glowRingOuter} />

            <div className={`${styles.chestReveal} ${styles.chestRevealStored}`}>
              <div className={styles.chestLid} />
              <div className={styles.chestBox}><Gift size={34} /></div>
              <span className={styles.sparkOne}>✦</span>
              <span className={styles.sparkTwo}>✦</span>
              <span className={styles.sparkThree}>✦</span>
              <span className={styles.sparkFour}>✦</span>
            </div>

            <div className={styles.chestDetailsContainer}>
              <p className={styles.chestRewardLabel}>{STRINGS.adventure.chestRewardLabel}</p>
              <h1 className={styles.chestFoundTitle}>{STRINGS.adventure.chestFoundTitle}</h1>
              {earnedChest ? (
                <div className={styles.epicChestMeta}>
                  <span className={styles.chestTierPill}>{STRINGS.adventure.chestTitle(earnedChest.chest_tier)}</span>
                  <span className={styles.chestScorePill}>{earnedChest.phase_score}%</span>
                  {earnedChestsCount > 1 ? <span className={styles.chestCountPill}>x{earnedChestsCount}</span> : null}
                </div>
              ) : null}
              <small className={styles.chestHintText}>{STRINGS.adventure.chestFoundHint}</small>
            </div>
          </div>
        );
      })()}
      {stage === "item" && earnedItem && (() => {
        const tier = CHEST_TIER_CONFIG[earnedChest?.chest_tier ?? "comum"] || CHEST_TIER_CONFIG.comum;
        const chestStyle = {
          "--chest-dark": tier.dark,
          "--chest-mid": tier.mid,
          "--chest-light": tier.light,
          "--chest-border": tier.border,
          "--chest-glow": tier.glow,
        } as CSSProperties;
        return (
          <>
            <div className={styles.itemChestReplay} style={chestStyle}>
              <div className={styles.chestReveal}>
                <div className={styles.chestLid} />
                <div className={styles.chestBox}><Gift size={34} /></div>
                <div className={styles.chestTreasure}>{earnedItem.emoji}</div>
                <span className={styles.sparkOne}>✦</span>
                <span className={styles.sparkTwo}>✦</span>
                <span className={styles.sparkThree}>✦</span>
                <span className={styles.sparkFour}>✦</span>
              </div>
            </div>
            <p>{STRINGS.adventure.earnedItem}</p>
            <h1>{earnedItem.name}</h1>
            {earnedItemsCount > 1 ? <span className={styles.itemCounter}>{earnedItemIndex + 1} / {earnedItemsCount}</span> : null}
            {earnedItem.source_character_name ? <span>{STRINGS.adventure.earnedItemFrom(earnedItem.source_character_name)}</span> : null}
            <span>{earnedItem.rarity}</span>
            <small>{earnedItem.lore}</small>
          </>
        );
      })()}
      <button 
        onClick={onNext} 
        type="button" 
        className={stage === "trophy" ? `${styles.staggerItem} ${styles['delay-4']}` : undefined}
      >
        {stage === "item" ? STRINGS.adventure.backToMap : stage === "chest" && !earnedItem ? STRINGS.adventure.backToMap : STRINGS.actions.continue}
      </button>
    </main>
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
