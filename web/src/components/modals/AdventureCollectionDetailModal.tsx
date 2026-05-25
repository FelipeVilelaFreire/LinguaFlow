"use client";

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
  const { busy, error, heroReward, run } = useAdventureCollectionAction({ onRefresh, onDone: onClose });

  const isInventory = detail.type === "inventory";
  const isChest = detail.type === "chest";
  const isWord = detail.type === "word";
  const title = isInventory
    ? detail.item.item.name
    : isChest
      ? STRINGS.adventure.chestTitle(detail.chest.chest_tier)
      : detail.word.target;
  const icon = isInventory ? detail.item.item.emoji : isChest ? "□" : "Aa";
  const description = isInventory
    ? detail.item.item.lore
    : isChest
      ? detail.chest.earned_item?.lore ?? STRINGS.adventure.chestEmptyReward
      : detail.word.native;
  const actionTarget = isInventory ? { type: "inventory" as const, item: detail.item } : isChest ? { type: "chest" as const, chest: detail.chest } : null;
  const actionState = getAdventureCollectionActionState(actionTarget, busy);

  return (
    <BaseModal closeLabel={STRINGS.actions.close} onClose={onClose} panelClassName={styles.panel}>
      <div className={styles.hero}>
        <span className={styles.icon}>{icon}</span>
        <div>
          <p>{STRINGS.adventure.details}</p>
          <h2 className={styles.title}>{title}</h2>
          <small>{isInventory ? detail.item.item.rarity : isChest ? detail.chest.status : detail.word.tier}</small>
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
            <Fact label={STRINGS.adventure.chestStatus} value={detail.chest.status} />
            <Fact label={STRINGS.adventure.chestReward} value={detail.chest.earned_item?.name ?? STRINGS.adventure.chestEmptyReward} />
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
        <p className={styles.success}>{STRINGS.adventure.heroHpRecovered}: +{heroReward.hp_delta} {STRINGS.adventure.heroHp}</p>
      ) : null}
      {error ? <p className={styles.error}>{error}</p> : null}
      {actionTarget ? (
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
