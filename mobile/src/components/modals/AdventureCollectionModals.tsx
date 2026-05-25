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
  const { busy, error, heroReward, run } = useAdventureCollectionAction({ onRefresh, onDone: onClose });

  if (!detail) {
    return null;
  }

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
    <BaseModal visible={Boolean(detail)} onClose={onClose}>
      <View style={styles.modalHero}>
        <Text style={styles.modalEmoji}>{icon}</Text>
        <View style={styles.modalHeroText}>
          <Text style={styles.modalRole}>{STRINGS.adventure.details}</Text>
          <Text style={styles.modalTitle}>{title}</Text>
          <Text style={styles.meta}>{isInventory ? detail.item.item.rarity : isChest ? detail.chest.status : detail.word.tier}</Text>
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
      </View>
      {heroReward ? <Text style={styles.modalSuccess}>{STRINGS.adventure.heroHpRecovered}: +{heroReward.hp_delta} {STRINGS.adventure.heroHp}</Text> : null}
      {error ? <Text style={styles.modalError}>{error}</Text> : null}
      {actionTarget ? (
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
