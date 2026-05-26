from apps.progress.models import WordMastery

from .models import (
    AdventureItem,
    AdventureProgress,
    UserInventoryItem,
    UserSkillMastery,
)
from .serializers import AdventureItemSerializer


SKILL_XP_BY_WORD_TIER = {
    WordMastery.TIER_BRONZE: 5,
    WordMastery.TIER_PRATA: 10,
    WordMastery.TIER_OURO: 18,
    WordMastery.TIER_DIAMANTE: 28,
    WordMastery.TIER_ESMERALDA: 45,
}


def award_skill_xp(user, item: AdventureItem, *, used: bool = False, bonus: int = 0):
    if not item.skill_id:
        return None
    mastery, _ = UserSkillMastery.objects.get_or_create(user=user, skill=item.skill)
    word_tier = None
    if item.word_id:
        word = WordMastery.objects.filter(user=user, vocabulary_word__word_id=item.word_id).first()
        word_tier = word.tier if word else None
    amount = item.skill.base_power + bonus + SKILL_XP_BY_WORD_TIER.get(word_tier, 0)
    mastery.add_xp(amount, used=used)
    return mastery


def award_inventory_item(user, item: AdventureItem):
    inv, created = UserInventoryItem.objects.get_or_create(user=user, item=item)
    reactivated = False
    if not created:
        if inv.is_used or inv.quantity <= 0:
            inv.quantity = 1
            inv.is_used = False
            inv.used_at = None
            reactivated = True
        else:
            inv.quantity += 1
        inv.save(update_fields=["quantity", "is_used", "used_at"])
    elif inv.quantity <= 0:
        inv.quantity = 1
        inv.is_used = False
        inv.used_at = None
        inv.save(update_fields=["quantity", "is_used", "used_at"])
    return inv, created, reactivated


def item_available_for_word_reward(user, item: AdventureItem) -> bool:
    if not item.source_phase_id:
        return True
    progress = AdventureProgress.objects.filter(user=user, chapter=item.chapter).first()
    current_phase = progress.current_phase if progress else 1
    return current_phase >= item.source_phase.number


def user_has_mastered_word(user, word_id: str) -> bool:
    if not word_id:
        return True
    return WordMastery.objects.filter(user=user, vocabulary_word__word_id=word_id, ever_correct=True).exists()


def serialize_earned_item(item: AdventureItem) -> dict:
    return AdventureItemSerializer(item).data
