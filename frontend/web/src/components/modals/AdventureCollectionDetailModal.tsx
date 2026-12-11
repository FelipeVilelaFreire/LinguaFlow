"use client";

import type { CSSProperties } from "react";
import { useEffect } from "react";
import { STRINGS } from "@linguaflow/shared-core";
import { getAdventureCollectionActionState, useAdventureCollectionAction } from "@linguaflow/shared-core/hooks/adventure";
import type { ApiUserChest, ApiUserInventoryItem } from "@linguaflow/shared-core";
import { Gift } from "lucide-react";
import { BaseModal } from "./BaseModal";
import styles from "./AdventureModal.module.css";

export type LearnedWord = { word_id: string; target: string; native: string; tier: string };
export type AdventureCollectionDetail =
  | { type: "inventory"; item: ApiUserInventoryItem }
  | { type: "chest"; chest: ApiUserChest }
  | { type: "word"; word: LearnedWord };

const CHEST_TIER_CONFIG = {
  comum: { dark: "#5b6573", mid: "#7f8a99", light: "#c7d2e1", border: "#c7d2e166", glow: "#94a3b833" },
  raro: { dark: "#174f89", mid: "#256fb4", light: "#7dd3fc", border: "#7dd3fc78", glow: "#60a5fa42" },
  epico: { dark: "#55308f", mid: "#805ad5", light: "#d8b4fe", border: "#d8b4fe82", glow: "#c084fc4f" },
  lendario: { dark: "#925f12", mid: "#d48a13", light: "#fde68a", border: "#fde68a8c", glow: "#fbbf2459" },
  mitico: { dark: "#0f5f75", mid: "#0f9fba", light: "#99f6e4", border: "#99f6e48c", glow: "#22d3ee66" },
};

export function AdventureCollectionDetailModal({
  detail,
  onClose,
  onRefresh,
}: {
  detail: AdventureCollectionDetail;
  onClose: () => void;
  onRefresh: () => Promise<void>;
}) {
  const { busy, error, heroReward, claimedChest, run } = useAdventureCollectionAction({ onRefresh, onDone: onClose });
  const healedHp = Math.max(heroReward?.hp_delta ?? 0, 0);
  const hpMax = Math.max(heroReward?.hp_max ?? 100, 1);
  const hpAfter = Math.min(Math.max(heroReward?.hp_current ?? hpMax, 0), hpMax);
  const hpBefore = Math.min(Math.max(hpAfter - healedHp, 0), hpMax);
  const hpBeforePercent = Math.round((hpBefore / hpMax) * 100);
  const hpAfterPercent = Math.round((hpAfter / hpMax) * 100);
  const hpBarStyle = {
    "--hp-before": `${hpBeforePercent}%`,
    "--hp-after": `${hpAfterPercent}%`,
  } as CSSProperties;

  useEffect(() => {
    if (!heroReward && !claimedChest) {
      return undefined;
    }
    const closeTimer = window.setTimeout(onClose, claimedChest ? 2300 : 1700);
    return () => window.clearTimeout(closeTimer);
  }, [claimedChest, heroReward, onClose]);

  const isInventory = detail.type === "inventory";
  const isChest = detail.type === "chest";
  const isWord = detail.type === "word";
  const chestDetail = isChest ? claimedChest ?? detail.chest : null;

  const tier = isChest ? CHEST_TIER_CONFIG[chestDetail!.chest_tier as keyof typeof CHEST_TIER_CONFIG] : null;
  const panelStyle = tier
    ? ({
        "--chest-dark": tier.dark,
        "--chest-mid": tier.mid,
        "--chest-light": tier.light,
        "--chest-border": tier.border,
        "--chest-glow": tier.glow,
      } as CSSProperties)
    : undefined;

  const title = isInventory
    ? detail.item.item.name
    : isChest
      ? claimedChest?.earned_item?.name ?? STRINGS.adventure.chestTitle(chestDetail!.chest_tier)
      : detail.word.target;
  const icon = isInventory ? detail.item.item.emoji : isChest ? "□" : "Aa";
  const description = isInventory
    ? detail.item.item.lore
    : isChest
      ? chestDetail?.earned_item?.lore ?? STRINGS.adventure.chestEmptyReward
      : detail.word.native;
  const revealIcon = isChest ? claimedChest?.earned_item?.emoji ?? icon : icon;
  const actionTarget = isInventory ? { type: "inventory" as const, item: detail.item } : isChest && !claimedChest ? { type: "chest" as const, chest: detail.chest } : null;
  const actionState = getAdventureCollectionActionState(actionTarget, busy);

  const chestReady = isChest && chestDetail && (
    chestDetail.is_ready ||
    chestDetail.status === "ready" ||
    (chestDetail.status === "opening" && chestDetail.unlock_at && new Date(chestDetail.unlock_at).getTime() <= Date.now())
  );

  const displayStatus = isChest && chestDetail
    ? (chestDetail.status === "claimed"
      ? STRINGS.adventure.chestAlreadyClaimed
      : chestReady
        ? STRINGS.adventure.ready
        : chestDetail.status === "opening"
          ? STRINGS.adventure.chestStatusOpening
          : chestDetail.status === "stored"
            ? STRINGS.adventure.chestStatusStored
            : chestDetail.status)
    : "";

  if (isInventory) {
    const item = detail.item.item;
    const rarity = item.rarity; // 'comum', 'raro', 'epico', 'lendario'
    const tier = CHEST_TIER_CONFIG[rarity as keyof typeof CHEST_TIER_CONFIG] || CHEST_TIER_CONFIG.comum;
    const panelStyle = {
      "--chest-dark": tier.dark,
      "--chest-mid": tier.mid,
      "--chest-light": tier.light,
      "--chest-border": tier.border,
      "--chest-glow": tier.glow,
    } as CSSProperties;

    return (
      <BaseModal
        closeLabel={STRINGS.actions.close}
        onClose={onClose}
        style={panelStyle}
        panelClassName={`${styles.itemPanel} ${heroReward ? styles.panelHealing : ""}`}
      >
        <div className={styles.itemModalContent}>
          {/* Header */}
          <div className={styles.itemHeader}>
            <span className={styles.itemEyebrow}>{STRINGS.adventure.details}</span>
            <h2 className={styles.itemTitle}>{item.name}</h2>
            <div className={styles.itemBadges}>
              <span className={styles.itemRarityBadge}>
                {STRINGS.adventure.itemRarity[rarity as "comum" | "raro" | "epico" | "lendario" | "mitico"]}
              </span>
              {item.hp_effect ? (
                <span className={styles.itemEffectBadge}>
                  +{item.hp_effect} {STRINGS.adventure.heroHp}
                </span>
              ) : null}
            </div>
          </div>

          {/* Main Visual & Info Section */}
          <div className={styles.itemMainSection}>
            <div className={styles.itemCardVisualWrapper}>
              <div className={styles.itemCardVisual}>
                <div className={styles.itemCardGlow} />
                <span className={styles.itemEmojiLarge}>{item.emoji}</span>
              </div>
            </div>

            <div className={styles.itemDetailsSection}>
              <p className={styles.itemLoreText}>{item.lore || STRINGS.adventure.chestEmptyReward}</p>
              
              <div className={styles.itemStatsList}>
                <div className={styles.itemStatRow}>
                  <span className={styles.itemStatLabel}>{STRINGS.adventure.itemAction}</span>
                  <span className={styles.itemStatValue}>{item.action}</span>
                </div>
                <div className={styles.itemStatRow}>
                  <span className={styles.itemStatLabel}>{STRINGS.adventure.itemSource}</span>
                  <span className={styles.itemStatValue}>
                    {item.source_character_name ?? STRINGS.adventure.phaseLabel(item.source_phase_number ?? 0)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Healing Transition Effect */}
          {heroReward ? (
            <div className={styles.healTransition}>
              <span className={styles.healItem}>{item.emoji}</span>
              <div className={styles.healBody}>
                <strong>{STRINGS.adventure.heroHpRecovered}</strong>
                <em>+{healedHp} {STRINGS.adventure.heroHp}</em>
                <i className={styles.healBar}>
                  <b style={hpBarStyle} />
                </i>
                <small>{hpAfter} / {hpMax} {STRINGS.adventure.heroHp}</small>
              </div>
            </div>
          ) : null}

          {error ? <p className={styles.error}>{error}</p> : null}

          {/* Use Button */}
          {actionTarget && !heroReward ? (
            <button
              className={styles.itemActionBtn}
              disabled={actionState.disabled}
              onClick={() => run(actionTarget)}
              type="button"
            >
              {actionState.label}
            </button>
          ) : null}
        </div>
      </BaseModal>
    );
  }

  if (isChest) {
    const showRewardText = !!claimedChest;
    return (
      <BaseModal
        closeLabel={STRINGS.actions.close}
        onClose={onClose}
        style={panelStyle}
        panelClassName={styles.chestPanel}
      >
        <div className={styles.chestModalContent}>
          <div className={styles.chestModalGlowBg} />
          
          <div className={styles.chestModalVisualWrapper}>
            <div className={`${styles.chestVisualLarge} ${claimedChest ? styles.chestVisualOpenLarge : ""}`}>
              <div className={styles.chestGlowLarge} />
              <div className={styles.chestLidLarge} />
              <div className={styles.chestBoxLarge}>
                <Gift size={32} />
              </div>
              {claimedChest ? (
                <div className={styles.chestRewardItemLarge}>
                  {claimedChest.earned_item?.emoji}
                </div>
              ) : null}
            </div>
          </div>

          <div className={styles.chestMetaContainer}>
            {showRewardText ? (
              <div className={styles.rewardRevealContainer}>
                <span className={styles.rewardRevealEyebrow}>{STRINGS.adventure.chestReward}</span>
                <h3 className={styles.rewardRevealTitle}>
                  {claimedChest.earned_item?.name || STRINGS.adventure.chestEmptyReward}
                </h3>
                {claimedChest.earned_item?.lore ? (
                  <p className={styles.rewardRevealLore}>
                    {claimedChest.earned_item.lore}
                  </p>
                ) : null}
              </div>
            ) : (
              <div className={styles.chestInfoContainer}>
                <h2 className={styles.chestTitleText}>
                  {STRINGS.adventure.chestTitle(chestDetail!.chest_tier)}
                </h2>
                <span className={styles.chestStatusBadge}>
                  {displayStatus}
                </span>
              </div>
            )}
          </div>

          {error ? <p className={styles.error}>{error}</p> : null}

          {actionTarget && !claimedChest ? (
            <button
              className={styles.chestActionBtn}
              disabled={actionState.disabled}
              onClick={() => run(actionTarget)}
              type="button"
            >
              {actionState.label}
            </button>
          ) : null}
        </div>
      </BaseModal>
    );
  }

  const word = detail.word;
  return (
    <BaseModal closeLabel={STRINGS.actions.close} onClose={onClose} style={panelStyle} panelClassName={styles.panel}>
      <div className={styles.hero}>
        <span className={styles.icon}>{revealIcon}</span>
        <div>
          <p>{STRINGS.adventure.details}</p>
          <h2 className={styles.title}>{title}</h2>
          <small>{word.tier}</small>
        </div>
      </div>
      <p className={styles.description}>{description}</p>
      <dl className={styles.facts}>
        <Fact label={STRINGS.adventure.wordNative} value={word.native} />
        <Fact label={STRINGS.adventure.wordTier} value={word.tier} />
      </dl>
    </BaseModal>
  );
}

function Fact({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
