import random

from apps.progress.models import WordMastery

from .models import AdventureItem, AdventurePhase, UserChest


CHEST_UNLOCK_MINUTES = {
    "comum": 2,
    "raro": 10,
    "epico": 30,
    "lendario": 120,
    "mitico": 240,
}

CHEST_OPENING_SLOTS = 2

CHEST_TIER_RANK = {
    "comum": 1,
    "raro": 2,
    "epico": 3,
    "lendario": 4,
}

CHEST_DROP_RATES = {
    "comum": {"comum": 75, "raro": 22, "epico": 3, "lendario": 0},
    "raro": {"comum": 40, "raro": 42, "epico": 16, "lendario": 2},
    "epico": {"comum": 15, "raro": 38, "epico": 35, "lendario": 12},
    "lendario": {"comum": 5, "raro": 25, "epico": 40, "lendario": 30},
}

RARITY_DESCENDING = ["lendario", "epico", "raro", "comum"]

WORD_GATED_RARITIES = {"raro", "epico", "lendario"}


def is_final_chest_phase(phase: AdventurePhase) -> bool:
    return phase.is_boss or phase.number == 25


def chest_tier_weights(phase: AdventurePhase, score: int) -> tuple[list[str], list[int]]:
    tiers = ["comum", "raro", "epico", "lendario"]
    if is_final_chest_phase(phase):
        if score >= 95:
            return tiers, [5, 40, 45, 10]
        if score >= 90:
            return tiers, [10, 48, 35, 7]
        if score >= 75:
            return tiers, [35, 45, 17, 3]
        return tiers, [78, 20, 2, 0]

    if score >= 95:
        return tiers, [18, 58, 20, 4]
    if score >= 90:
        return tiers, [25, 57, 16, 2]
    if score >= 75:
        return tiers, [48, 42, 9, 1]
    return tiers, [84, 15, 1, 0]


def score_to_chest_tier(score: int, phase: AdventurePhase | None = None) -> str | None:
    if score < 60:
        return None

    if phase is None:
        tiers = ["comum", "raro", "epico", "lendario"]
        weights = [18, 62, 19, 1] if score >= 95 else [25, 60, 15, 0]
    else:
        tiers, weights = chest_tier_weights(phase, score)

    return random.choices(tiers, weights=weights, k=1)[0]


def phase_chest_count(phase: AdventurePhase) -> int:
    if not phase.has_chest:
        return 0
    if phase.number == 25:
        return 4
    if phase.number % 5 == 0:
        return 2
    return 1


def bonus_chest_tier(primary_tier: str | None) -> str:
    if primary_tier in {"lendario", "epico"}:
        return "raro"
    return "comum"


def phase_chest_tiers(phase: AdventurePhase, score: int) -> list[str]:
    count = phase_chest_count(phase)
    if count <= 0:
        return []
    primary_tier = score_to_chest_tier(score, phase)
    if not primary_tier:
        return []
    if count == 1:
        return [primary_tier]
    bonus_tiers = [bonus_chest_tier(primary_tier), "comum", "comum"]
    return [primary_tier, *bonus_tiers[: count - 1]]


def sync_phase_chests(user, phase: AdventurePhase, score: int) -> list[UserChest]:
    chests = []
    for reward_slot, chest_tier in enumerate(phase_chest_tiers(phase, score), start=1):
        chest, created = UserChest.objects.get_or_create(
            user=user,
            phase=phase,
            reward_slot=reward_slot,
            defaults={
                "chapter": phase.chapter,
                "chest_tier": chest_tier,
                "phase_score": score,
            },
        )
        if (
            not created
            and chest.status == UserChest.STATUS_STORED
            and (
                score > chest.phase_score
                or CHEST_TIER_RANK.get(chest_tier, 0) > CHEST_TIER_RANK.get(chest.chest_tier, 0)
            )
        ):
            chest.phase_score = score
            chest.chest_tier = chest_tier
            chest.save(update_fields=["phase_score", "chest_tier"])
        chests.append(chest)
    return chests


def roll_chest_item(user, chest: UserChest):
    rates = CHEST_DROP_RATES.get(chest.chest_tier, CHEST_DROP_RATES["comum"])
    rolled_rarity = random.choices(list(rates.keys()), weights=list(rates.values()), k=1)[0]
    mastered_word_ids = set(
        WordMastery.objects.filter(user=user, ever_correct=True).values_list("vocabulary_word__word_id", flat=True)
    )

    def eligible_items(rarity):
        qs = AdventureItem.objects.filter(
            chapter=chest.chapter,
            rarity=rarity,
            is_degraded=False,
            source_phase__isnull=True,
        ).select_related("skill")
        items = []
        for item in qs:
            if rarity in WORD_GATED_RARITIES and item.word_id and item.word_id not in mastered_word_ids:
                continue
            items.append(item)
        return items

    start_idx = RARITY_DESCENDING.index(rolled_rarity)
    for rarity in RARITY_DESCENDING[start_idx:]:
        candidates = eligible_items(rarity)
        if candidates:
            return random.choice(candidates), rarity
    return None, ""
