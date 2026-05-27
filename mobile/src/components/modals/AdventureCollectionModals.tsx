import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { STRINGS, getCharacterAvatar } from "@linguaflow/shared-core";
import { getAdventureCollectionActionState, useAdventureCollectionAction } from "@linguaflow/shared-core/hooks/adventure";
import type { ApiAdventureCharacter, ApiUserChest, ApiUserInventoryItem } from "@linguaflow/shared-core";
import { CharacterAvatar } from "@/src/components/shared";
import { BaseModal } from "./BaseModal";
import { styles } from "./AdventureCollectionModals.styles";

export type LearnedWord = { word_id: string; target: string; native: string; tier: string };
export type AdventureCollectionDetail =
  | { type: "inventory"; item: ApiUserInventoryItem }
  | { type: "chest"; chest: ApiUserChest }
  | { type: "word"; word: LearnedWord };

type DetailModalProps = {
  detail: AdventureCollectionDetail | null;
  onClose: () => void;
  onRefresh: () => Promise<void>;
};

export function AdventureCollectionDetailModal({ detail, onClose, onRefresh }: DetailModalProps) {
  const { busy, error, heroReward, claimedChest, run } = useAdventureCollectionAction({ onRefresh, onDone: onClose });
  const healedHp = Math.max(heroReward?.hp_delta ?? 0, 0);
  const hpMax = Math.max(heroReward?.hp_max ?? 100, 1);
  const hpAfter = Math.min(Math.max(heroReward?.hp_current ?? hpMax, 0), hpMax);
  const hpBefore = Math.min(Math.max(hpAfter - healedHp, 0), hpMax);
  const hpBeforePercent = Math.round((hpBefore / hpMax) * 100);
  const hpAfterPercent = Math.round((hpAfter / hpMax) * 100);

  useEffect(() => {
    if (!heroReward && !claimedChest) {
      return undefined;
    }
    const closeTimer = setTimeout(onClose, claimedChest ? 2300 : 1700);
    return () => clearTimeout(closeTimer);
  }, [claimedChest, heroReward, onClose]);

  if (!detail) {
    return null;
  }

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
    <BaseModal visible={Boolean(detail)} onClose={onClose}>
      <View style={styles.modalHero}>
        <Text style={styles.modalEmoji}>{revealIcon}</Text>
        <View style={styles.modalHeroText}>
          <Text style={styles.modalRole}>{STRINGS.adventure.details}</Text>
          <Text style={styles.modalTitle}>{title}</Text>
          <Text style={styles.meta}>{isInventory ? detail.item.item.rarity : isChest ? chestDetail?.earned_item?.rarity ?? chestDetail?.status : detail.word.tier}</Text>
        </View>
      </View>
      <Text style={styles.modalDescription}>{description}</Text>
      <View style={styles.factGrid}>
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
      </View>
      {heroReward ? (
        <View style={styles.healTransition}>
          <Text style={styles.healItem}>{revealIcon}</Text>
          <View style={styles.healBody}>
            <Text style={styles.healLabel}>{STRINGS.adventure.heroHpRecovered}</Text>
            <Text style={styles.healAmount}>+{healedHp} {STRINGS.adventure.heroHp}</Text>
            <View style={styles.healBar}>
              <View style={[styles.healBarBefore, { width: `${hpBeforePercent}%` }]} />
              <View style={[styles.healBarAfter, { width: `${hpAfterPercent}%` }]} />
            </View>
            <Text style={styles.healMeta}>{hpAfter} / {hpMax} {STRINGS.adventure.heroHp}</Text>
          </View>
        </View>
      ) : null}
      {error ? <Text style={styles.modalError}>{error}</Text> : null}
      {actionTarget && !heroReward ? (
        <Pressable disabled={actionState.disabled} style={[styles.actionButton, actionState.disabled ? styles.disabledAction : null]} onPress={() => run(actionTarget)}>
          <Text style={styles.actionButtonText}>{actionState.label}</Text>
        </Pressable>
      ) : null}
    </BaseModal>
  );
}

export function AdventureCharacterModal({ character, langCode, onClose }: { character: ApiAdventureCharacter | null; langCode: string; onClose: () => void }) {
  if (!character) {
    return null;
  }

  return (
    <BaseModal visible={Boolean(character)} onClose={onClose}>
      <View style={styles.modalHero}>
        <CharacterAvatar
          emoji={character.emoji}
          langCode={langCode}
          name={character.name}
          size={82}
          slug={character.slug || getCharacterAvatar(character.name)?.slug}
          style={styles.characterAvatar}
        />
        <View style={styles.modalHeroText}>
          <Text style={styles.modalTitle}>{character.name}</Text>
          <Text style={styles.modalRole}>{character.role}</Text>
        </View>
      </View>
      <Text style={styles.modalDescription}>{character.description}</Text>
      {character.quote ? <Text style={styles.quote}>"{character.quote}"</Text> : null}
    </BaseModal>
  );
}

function Fact({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={styles.fact}>
      <Text style={styles.factLabel}>{label}</Text>
      <Text style={styles.factValue}>{value}</Text>
    </View>
  );
}
