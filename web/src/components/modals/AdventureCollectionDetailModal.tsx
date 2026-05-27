"use client";

import type { CSSProperties } from "react";
import { useEffect } from "react";
import { STRINGS } from "@linguaflow/shared-core";
import { getAdventureCollectionActionState, useAdventureCollectionAction } from "@linguaflow/shared-core/hooks/adventure";
import type { ApiUserChest, ApiUserInventoryItem } from "@linguaflow/shared-core";
import { BaseModal } from "./BaseModal";
import styles from "./AdventureModal.module.css";

export type LearnedWord = { word_id: string; target: string; native: string; tier: string };
export type AdventureCollectionDetail =
  | { type: "inventory"; item: ApiUserInventoryItem }
  | { type: "chest"; chest: ApiUserChest }
  | { type: "word"; word: LearnedWord };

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

  return (
    <BaseModal closeLabel={STRINGS.actions.close} onClose={onClose} panelClassName={`${styles.panel} ${heroReward ? styles.panelHealing : ""}`}>
      <div className={styles.hero}>
        <span className={styles.icon}>{revealIcon}</span>
        <div>
          <p>{STRINGS.adventure.details}</p>
          <h2 className={styles.title}>{title}</h2>
          <small>{isInventory ? detail.item.item.rarity : isChest ? chestDetail?.earned_item?.rarity ?? chestDetail?.status : detail.word.tier}</small>
        </div>
      </div>
      <p className={styles.description}>{description}</p>
      <dl className={styles.facts}>
        {isInventory ? (
          <>
            <Fact label={STRINGS.adventure.itemAction} value={detail.item.item.action} />
            {detail.item.item.hp_effect ? <Fact label={STRINGS.adventure.heroHp} value={STRINGS.adventure.itemHealsHp(detail.item.item.hp_effect)} /> : null}
            <Fact label={STRINGS.adventure.itemSource} value={detail.item.item.source_character_name ?? STRINGS.adventure.phaseLabel(detail.item.item.source_phase_number ?? 0)} />
          </>
        ) : null}
        {isChest ? (
          <>
            <Fact label={STRINGS.adventure.chestStatus} value={chestDetail?.status ?? detail.chest.status} />
            <Fact label={STRINGS.adventure.chestReward} value={chestDetail?.earned_item?.name ?? STRINGS.adventure.chestEmptyReward} />
          </>
        ) : null}
        {isWord ? (
          <>
            <Fact label={STRINGS.adventure.wordNative} value={detail.word.native} />
            <Fact label={STRINGS.adventure.wordTier} value={detail.word.tier} />
          </>
        ) : null}
      </dl>
      {heroReward ? (
        <div className={styles.healTransition}>
          <span className={styles.healItem}>{revealIcon}</span>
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
      {actionTarget && !heroReward ? (
        <button
          className={styles.action}
          disabled={actionState.disabled}
          onClick={() => run(actionTarget)}
          type="button"
        >
          {actionState.label}
        </button>
      ) : null}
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
