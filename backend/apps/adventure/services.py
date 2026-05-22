from datetime import timedelta

from django.utils import timezone
from rest_framework.exceptions import ValidationError

from apps.progress.models import DailyStreak

from .chests import CHEST_OPENING_SLOTS, CHEST_UNLOCK_MINUTES, roll_chest_item, sync_phase_chests
from .flags import set_adventure_flag
from .models import AdventureItem, AdventurePhase, AdventurePhaseCompletion, AdventureProgress, UserChest
from .rewards import award_inventory_item, award_skill_xp, serialize_earned_item, user_has_mastered_word


def validated_phase_score(payload) -> int:
    try:
        mistakes = int(payload.get("mistakes"))
    except (TypeError, ValueError):
        mistakes = None

    if mistakes is not None:
        return max(0, min(100, 100 - max(0, mistakes) * 5))

    try:
        return max(0, min(100, int(payload.get("score", 0))))
    except (TypeError, ValueError):
        return 0


def complete_adventure_phase(user, phase: AdventurePhase, payload) -> dict:
    score = validated_phase_score(payload)

    AdventurePhaseCompletion.objects.update_or_create(
        user=user,
        phase=phase,
        defaults={"score": score},
    )

    progress, _ = AdventureProgress.objects.get_or_create(user=user, chapter=phase.chapter)
    next_phase = phase.chapter.phases.filter(number__gt=phase.number).order_by("number").first()
    if next_phase and progress.current_phase <= phase.number:
        progress.current_phase = next_phase.number
        progress.save(update_fields=["current_phase"])

    if phase.is_boss:
        progress.reward_unlocked = True
        progress.completed_at = timezone.now()
        progress.save(update_fields=["reward_unlocked", "completed_at"])

    earned_items = []
    for item in AdventureItem.objects.filter(source_phase=phase).order_by("order"):
        if not user_has_mastered_word(user, item.word_id):
            continue
        _, created, reactivated = award_inventory_item(user, item)
        if created or reactivated:
            award_skill_xp(user, item, bonus=10)
            earned_items.append(serialize_earned_item(item))

    earned_chests = sync_phase_chests(user, phase, score)

    set_adventure_flag(user, f"phase_{phase.id}_completed", value=str(score))
    if score >= 95:
        set_adventure_flag(user, f"phase_{phase.id}_perfect")
    if score < 60:
        set_adventure_flag(user, f"phase_{phase.id}_struggled")
    if phase.chapter.phases.filter(number=1).first() == phase:
        set_adventure_flag(user, f"chapter_{phase.chapter.slug}_started")

    streak_obj, _ = DailyStreak.objects.get_or_create(user=user)

    return {
        "score": score,
        "phase": phase,
        "progress": progress,
        "earned_item": earned_items[0] if earned_items else None,
        "earned_items": earned_items,
        "earned_chest": earned_chests[0] if earned_chests else None,
        "earned_chests": earned_chests,
        "streak": streak_obj.record_activity(),
    }


def start_user_chest(user, chest: UserChest) -> UserChest:
    if chest.status != UserChest.STATUS_STORED:
        raise ValidationError({"detail": "Este bau nao esta armazenado."})

    occupied_slots = (
        UserChest.objects
        .filter(user=user, status__in=[UserChest.STATUS_OPENING, UserChest.STATUS_READY])
        .exclude(pk=chest.pk)
        .count()
    )
    if occupied_slots >= CHEST_OPENING_SLOTS:
        raise ValidationError({"detail": "Os dois slots de abertura ja estao ocupados."})

    minutes = CHEST_UNLOCK_MINUTES.get(chest.chest_tier, 2)
    chest.status = UserChest.STATUS_OPENING
    chest.started_at = timezone.now()
    chest.unlock_at = chest.started_at + timedelta(minutes=minutes)
    chest.save(update_fields=["status", "started_at", "unlock_at"])
    return chest


def claim_user_chest(user, chest: UserChest) -> UserChest:
    if not chest.is_ready:
        raise ValidationError({"detail": "Este bau ainda nao esta pronto."})

    if not chest.earned_item_id:
        item, rolled_rarity = roll_chest_item(user, chest)
        if item:
            _, item_created, item_reactivated = award_inventory_item(user, item)
            if item_created or item_reactivated:
                award_skill_xp(user, item, bonus=20)
            chest.earned_item = item
            chest.rolled_rarity = rolled_rarity

    chest.status = UserChest.STATUS_CLAIMED
    chest.claimed_at = timezone.now()
    chest.save(update_fields=["earned_item", "rolled_rarity", "status", "claimed_at"])
    return chest
