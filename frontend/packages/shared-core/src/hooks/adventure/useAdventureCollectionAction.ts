import { useCallback, useState } from "react";
import { STRINGS } from "../../constants/strings";
import { adventureService } from "../../services/adventureService";
import type { ApiUserChest, ApiUserInventoryItem, HeroReward } from "../../types/adventure";

export type AdventureCollectionActionTarget =
  | { type: "inventory"; item: ApiUserInventoryItem }
  | { type: "chest"; chest: ApiUserChest };

export function getAdventureCollectionActionState(target: AdventureCollectionActionTarget | null, busy = false) {
  if (!target) {
    return { disabled: true, label: "", errorLabel: STRINGS.adventure.actionError };
  }

  if (target.type === "inventory") {
    const hpEffect = target.item.item.hp_effect ?? 0;
    return {
      disabled: busy || target.item.is_used,
      label: target.item.is_used
        ? STRINGS.adventure.itemAlreadyUsed
        : hpEffect > 0 ? STRINGS.adventure.itemHealsHp(hpEffect) : STRINGS.adventure.useItem,
      errorLabel: STRINGS.adventure.actionError,
    };
  }

  const { chest } = target;
  const isReady = chest.is_ready || chest.status === "ready" || (chest.status === "opening" && chest.unlock_at && new Date(chest.unlock_at).getTime() <= Date.now());

  return {
    disabled: busy || chest.status === "claimed" || (chest.status !== "stored" && !isReady),
    label: chest.status === "claimed"
      ? STRINGS.adventure.chestAlreadyClaimed
      : isReady
        ? STRINGS.adventure.claimChest
        : chest.status === "stored"
          ? STRINGS.adventure.startChest
          : STRINGS.adventure.chestStatusWaiting,
    errorLabel: STRINGS.adventure.actionError,
  };
}

export function useAdventureCollectionAction({
  onRefresh,
  onDone,
}: {
  onRefresh: () => Promise<void>;
  onDone: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [heroReward, setHeroReward] = useState<HeroReward | null>(null);
  const [claimedChest, setClaimedChest] = useState<ApiUserChest | null>(null);

  const run = useCallback(async (target: AdventureCollectionActionTarget) => {
    setBusy(true);
    setError(null);
    setHeroReward(null);
    setClaimedChest(null);
    try {
      if (target.type === "inventory") {
        const result = await adventureService.useInventoryItem(target.item.id);
        setHeroReward(result.hero_reward ?? null);
        await onRefresh();
        if (!result.hero_reward) onDone();
        return;
      }

      const isReady = target.chest.is_ready || target.chest.status === "ready" || (target.chest.status === "opening" && target.chest.unlock_at && new Date(target.chest.unlock_at).getTime() <= Date.now());

      if (isReady) {
        const result = await adventureService.claimChest(target.chest.id);
        setClaimedChest(result);
        await onRefresh();
        return;
      } else {
        await adventureService.startChest(target.chest.id);
      }
      await onRefresh();
      onDone();
    } catch {
      setError(STRINGS.adventure.actionError);
    } finally {
      setBusy(false);
    }
  }, [onDone, onRefresh]);

  return { busy, error, heroReward, claimedChest, run };
}
