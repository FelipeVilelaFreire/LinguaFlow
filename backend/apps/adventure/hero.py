from datetime import timedelta

from django.db.models import Sum
from django.utils import timezone

from .models import AdventureItem, HeroHPEvent, HeroProfile, HeroXPEvent, PhaseSection, UserInventoryItem


LEVEL_THRESHOLDS = [0, 100, 260, 520, 900, 1400, 2100, 3000, 4200, 5600]

WORD_TIER_XP = {
    "bronze": 5,
    "prata": 10,
    "ouro": 18,
    "diamante": 30,
    "esmeralda": 50,
}

PASSIVE_RECOVERY_HOURS = 4
PASSIVE_RECOVERY_AMOUNT = 50

HERO_RANKS = [
    {"key": "bronze", "min_xp": 0},
    {"key": "prata", "min_xp": 1000},
    {"key": "ouro", "min_xp": 3000},
    {"key": "platina", "min_xp": 7000},
    {"key": "diamante", "min_xp": 14000},
    {"key": "mestre", "min_xp": 25000},
    {"key": "lendario", "min_xp": 40000},
]


from apps.goals.selectors import current_goal_for_user


def get_hero_profile(user) -> HeroProfile:
    goal = current_goal_for_user(user)
    if not goal:
        from apps.goals.models import Goal
        goal = Goal.objects.filter(user=user).first()
    if not goal:
        return HeroProfile(user=user, xp_total=0, level=1, current_hp=100, max_hp=100)
    profile, _ = HeroProfile.objects.get_or_create(goal=goal, defaults={"user": user})
    return profile



def next_passive_recovery_at(profile: HeroProfile):
    if profile.current_hp >= profile.max_hp:
        return None
    return profile.updated_at + timedelta(hours=PASSIVE_RECOVERY_HOURS)


def hero_recovery_payload(profile: HeroProfile) -> dict:
    next_recovery = next_passive_recovery_at(profile)
    return {
        "is_exhausted": profile.current_hp <= 0,
        "next_passive_recovery_at": next_recovery,
        "passive_recovery_amount": PASSIVE_RECOVERY_AMOUNT,
        "passive_recovery_hours": PASSIVE_RECOVERY_HOURS,
    }


def apply_passive_hp_recovery(user) -> tuple[HeroProfile, int]:
    profile = get_hero_profile(user)
    if profile.current_hp >= profile.max_hp:
        return profile, 0
    elapsed = timezone.now() - profile.updated_at
    periods = max(0, int(elapsed.total_seconds() // (PASSIVE_RECOVERY_HOURS * 60 * 60)))
    if periods <= 0:
        return profile, 0
    before_hp = profile.current_hp
    profile.current_hp = min(profile.max_hp, profile.current_hp + periods * PASSIVE_RECOVERY_AMOUNT)
    recovered = profile.current_hp - before_hp
    if recovered > 0:
        profile.save(update_fields=["current_hp", "updated_at"])
    return profile, recovered


def xp_bounds_for_level(level: int) -> tuple[int, int | None]:
    index = max(0, level - 1)
    current = LEVEL_THRESHOLDS[index] if index < len(LEVEL_THRESHOLDS) else LEVEL_THRESHOLDS[-1]
    next_value = LEVEL_THRESHOLDS[index + 1] if index + 1 < len(LEVEL_THRESHOLDS) else None
    return current, next_value


def hero_rank_payload(xp_total: int) -> dict:
    xp_total = max(0, int(xp_total or 0))
    current_index = 0
    for index, rank in enumerate(HERO_RANKS):
        if xp_total >= rank["min_xp"]:
            current_index = index
        else:
            break

    rank = HERO_RANKS[current_index]
    next_rank = HERO_RANKS[current_index + 1] if current_index + 1 < len(HERO_RANKS) else None
    rank_floor = rank["min_xp"]
    rank_ceiling = next_rank["min_xp"] if next_rank else None

    if rank_ceiling:
        rank_span = max(1, rank_ceiling - rank_floor)
        rank_xp = min(rank_span, max(0, xp_total - rank_floor))
        progress_pct = int((rank_xp / rank_span) * 100)
        division_index = min(2, int((rank_xp / rank_span) * 3))
        division = ["III", "II", "I"][division_index]
    else:
        rank_xp = max(0, xp_total - rank_floor)
        rank_span = None
        progress_pct = 100
        division = ""

    return {
        "key": rank["key"],
        "division": division,
        "score": xp_total,
        "current_floor": rank_floor,
        "next_floor": rank_ceiling,
        "progress_current": rank_xp,
        "progress_next": rank_span,
        "progress_pct": progress_pct,
        "next_key": next_rank["key"] if next_rank else None,
    }


def hero_reward_payload(profile: HeroProfile, event: HeroXPEvent | None, before_level: int | None = None) -> dict | None:
    if not event:
        return None
    current, next_value = xp_bounds_for_level(profile.level)
    return {
        "xp_awarded": event.amount,
        "hp_delta": 0,
        "level": profile.level,
        "level_up": before_level is not None and profile.level > before_level,
        "xp_total": profile.xp_total,
        "xp_current_level": current,
        "xp_next_level": next_value,
        "hp_current": profile.current_hp,
        "hp_max": profile.max_hp,
        "rank": hero_rank_payload(profile.xp_total),
        **hero_recovery_payload(profile),
    }


def award_hero_xp(user, *, amount: int, reason: str, source_key: str) -> tuple[HeroProfile, HeroXPEvent | None, dict | None]:
    amount = max(0, int(amount or 0))
    profile = get_hero_profile(user)
    if amount <= 0 or not source_key:
        return profile, None, None

    event, created = HeroXPEvent.objects.get_or_create(
        user=user,
        reason=reason,
        source_key=source_key,
        defaults={"profile": profile, "amount": amount},
    )
    before_level = profile.level
    if created:
        profile.add_xp(amount)
    event = event if created else None
    return profile, event, hero_reward_payload(profile, event, before_level)


def award_word_hero_xp(user, *, word_id: str, tier: str, created: bool, promoted: bool):
    if created:
        return award_hero_xp(
            user,
            amount=WORD_TIER_XP["bronze"],
            reason=HeroXPEvent.REASON_WORD_BRONZE,
            source_key=word_id,
        )
    if promoted:
        return award_hero_xp(
            user,
            amount=WORD_TIER_XP.get(tier, 0),
            reason=HeroXPEvent.REASON_WORD_PROMOTION,
            source_key=f"{word_id}:{tier}",
        )
    return get_hero_profile(user), None, None


def hero_hp_payload(profile: HeroProfile, hp_event: HeroHPEvent | None) -> dict | None:
    if not hp_event:
        return None
    current, next_value = xp_bounds_for_level(profile.level)
    return {
        "xp_awarded": 0,
        "hp_delta": hp_event.delta,
        "level": profile.level,
        "level_up": False,
        "xp_total": profile.xp_total,
        "xp_current_level": current,
        "xp_next_level": next_value,
        "hp_current": profile.current_hp,
        "hp_max": profile.max_hp,
        "rank": hero_rank_payload(profile.xp_total),
        **hero_recovery_payload(profile),
    }


def item_hp_effect(item: AdventureItem) -> int:
    if item.hp_effect > 0:
        return item.hp_effect
    if item.is_degraded:
        return 0
    rarity_bonus = {
        AdventureItem.RARITY_COMUM: 0,
        AdventureItem.RARITY_RARO: 3,
        AdventureItem.RARITY_EPICO: 7,
        AdventureItem.RARITY_LENDARIO: 12,
    }.get(item.rarity, 0)
    base_by_tag = {
        AdventureItem.TAG_BEBIDA: 4,
        AdventureItem.TAG_COMIDA: 5,
        AdventureItem.TAG_REMEDIO: 5,
    }
    return base_by_tag.get(item.item_tag, 0) + rarity_bonus


def apply_item_heal(user, inventory_item: UserInventoryItem) -> tuple[HeroProfile, HeroHPEvent | None, dict | None]:
    amount = item_hp_effect(inventory_item.item)
    profile, _ = apply_passive_hp_recovery(user)
    if amount <= 0:
        return profile, None, None

    event, created = HeroHPEvent.objects.get_or_create(
        user=user,
        reason=HeroHPEvent.REASON_ITEM_HEAL,
        source_key=f"inventory:{inventory_item.id}:use:{inventory_item.used_count + 1}",
        defaults={"profile": profile, "delta": 0},
    )
    if not created:
        return profile, None, None

    before_hp = profile.current_hp
    profile.current_hp = min(profile.max_hp, profile.current_hp + amount)
    actual_delta = profile.current_hp - before_hp
    if actual_delta <= 0:
        event.delete()
        return profile, None, None
    profile.save(update_fields=["current_hp", "updated_at"])
    event.delta = actual_delta
    event.save(update_fields=["delta"])
    return profile, event, hero_hp_payload(profile, event)


def section_hp_loss_amount(
    profile: HeroProfile,
    *,
    mistakes: int,
    max_consecutive_mistakes: int = 0,
    section_type: str,
    phase_is_boss: bool,
    remaining_phase_loss: int,
) -> int:
    mistakes = max(0, int(mistakes or 0))
    if mistakes <= 0 or remaining_phase_loss <= 0 or profile.current_hp <= 0:
        return 0
    per_mistake = 6 if phase_is_boss or section_type == PhaseSection.TYPE_OBSTACULO else 4
    if profile.current_hp < 20:
        per_mistake = max(2, per_mistake // 2)
    streak_extra = max(0, min(mistakes, int(max_consecutive_mistakes or 0)) - 2) * per_mistake
    section_cap = 20
    return min(profile.current_hp, remaining_phase_loss, section_cap, mistakes * per_mistake + streak_extra)


def apply_section_hp_loss(
    user,
    phase,
    *,
    section_number: int,
    section_type: str = "",
    mistakes: int = 0,
    max_consecutive_mistakes: int = 0,
) -> tuple[HeroProfile, HeroHPEvent | None, dict | None]:
    profile, _ = apply_passive_hp_recovery(user)
    section_number = max(1, int(section_number or 1))
    source_key = f"phase:{phase.id}:section:{section_number}"

    existing = HeroHPEvent.objects.filter(
        user=user,
        reason=HeroHPEvent.REASON_SECTION_MISTAKES,
        source_key=source_key,
    ).first()
    if existing:
        return profile, None, None

    phase_prefix = f"phase:{phase.id}:section:"
    phase_loss = (
        HeroHPEvent.objects
        .filter(user=user, reason=HeroHPEvent.REASON_SECTION_MISTAKES, source_key__startswith=phase_prefix)
        .aggregate(total=Sum("delta"))
        .get("total")
        or 0
    )
    remaining_phase_loss = max(0, (60 if phase.is_boss else 35) + int(phase_loss))
    amount = section_hp_loss_amount(
        profile,
        mistakes=mistakes,
        max_consecutive_mistakes=max_consecutive_mistakes,
        section_type=section_type,
        phase_is_boss=phase.is_boss,
        remaining_phase_loss=remaining_phase_loss,
    )
    if amount <= 0:
        return profile, None, None

    profile.current_hp = max(0, profile.current_hp - amount)
    profile.save(update_fields=["current_hp", "updated_at"])
    event = HeroHPEvent.objects.create(
        user=user,
        profile=profile,
        delta=-amount,
        reason=HeroHPEvent.REASON_SECTION_MISTAKES,
        source_key=source_key,
    )
    return profile, event, hero_hp_payload(profile, event)
