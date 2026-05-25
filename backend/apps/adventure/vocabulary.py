import random
from datetime import timedelta

from django.utils import timezone

from apps.progress.models import VocabularyWord, WordMastery

from .models import AdventureItem, UserInventoryItem
from .hero import award_word_hero_xp
from .rewards import award_inventory_item, award_skill_xp, item_available_for_word_reward
from .text_utils import repair_mojibake


TIER_INTERVALS = {
    WordMastery.TIER_BRONZE: timedelta(days=1),
    WordMastery.TIER_PRATA: timedelta(days=3),
    WordMastery.TIER_OURO: timedelta(days=7),
    WordMastery.TIER_DIAMANTE: timedelta(days=14),
    WordMastery.TIER_ESMERALDA: timedelta(days=30),
}

WRITE_TIERS = {WordMastery.TIER_DIAMANTE, WordMastery.TIER_ESMERALDA}


def build_srs_exercise(word: WordMastery, pool: list) -> dict:
    target = repair_mojibake(word.target or "")
    native = repair_mojibake(word.native or "")

    if word.tier in WRITE_TIERS:
        hint = (target[0] + "." * (len(target) - 1)) if len(target) > 1 else target
        return {
            "kind": "write_word",
            "word_id": word.word_id,
            "tier": word.tier,
            "target": target,
            "native": native,
            "prompt": f"Como se diz '{native}'?",
            "answer": target,
            "hint": hint,
        }

    if word.tier == WordMastery.TIER_OURO:
        question = f"O que significa '{target}'?"
        correct_text = native
        texts = [repair_mojibake(d.native) for d in pool if d.native and repair_mojibake(d.native) != native]
    else:
        question = f"Como se diz '{native}'?"
        correct_text = target
        texts = [repair_mojibake(d.target) for d in pool if d.target and repair_mojibake(d.target) != target]

    random.shuffle(texts)
    distractors = (texts[:3] + ["-", "-", "-"])[:3]

    correct_pos = random.randint(0, 3)
    ids = ["a", "b", "c", "d"]
    options, di = [], 0
    for i, oid in enumerate(ids):
        if i == correct_pos:
            options.append({"id": oid, "text": correct_text})
        else:
            options.append({"id": oid, "text": distractors[di]})
            di += 1

    return {
        "kind": "multiple_choice",
        "word_id": word.word_id,
        "tier": word.tier,
        "target": target,
        "native": native,
        "question": question,
        "options": options,
        "correct": ids[correct_pos],
    }


def build_srs_session(user, lang_code: str) -> dict:
    now = timezone.now()
    all_words = list(
        WordMastery.objects.select_related("vocabulary_word").filter(
            user=user,
            vocabulary_word__lang_code=lang_code,
        )
    )
    total = len(all_words)
    due = [
        word for word in all_words
        if word.last_seen_at is None
        or (now - word.last_seen_at) >= TIER_INTERVALS.get(word.tier, timedelta(days=1))
    ]

    if not due:
        return {"total": total, "due_count": 0, "exercises": []}

    session_words = due[:20]
    random.shuffle(session_words)
    session_ids = {word.word_id for word in session_words}
    distractor_pool = [word for word in all_words if word.word_id not in session_ids]
    return {
        "total": total,
        "due_count": len(due),
        "exercises": [build_srs_exercise(word, distractor_pool) for word in session_words],
    }


def get_or_create_vocabulary_word(
    word_id: str,
    *,
    target: str = "",
    native: str = "",
    lang_code: str = "",
) -> tuple[VocabularyWord, bool]:
    if not lang_code and "_" in word_id:
        lang_code = word_id.split("_", 1)[0].lower()

    word, created = VocabularyWord.objects.get_or_create(
        word_id=word_id,
        defaults={
            "target": target or word_id,
            "native": native or "",
            "lang_code": lang_code,
        },
    )

    updated_fields = []
    repaired_target = repair_mojibake(word.target)
    repaired_native = repair_mojibake(word.native)
    if repaired_target != word.target:
        word.target = repaired_target
        updated_fields.append("target")
    if repaired_native != word.native:
        word.native = repaired_native
        updated_fields.append("native")
    if target and word.target != target:
        word.target = target
        updated_fields.append("target")
    if native and word.native != native:
        word.native = native
        updated_fields.append("native")
    if lang_code and not word.lang_code:
        word.lang_code = lang_code
        updated_fields.append("lang_code")
    if updated_fields:
        word.save(update_fields=sorted(set(updated_fields + ["updated_at"])))

    return word, created


def record_word_answer(user, payload) -> dict:
    word_id = payload.get("word_id")
    if not word_id:
        return {"error": "word_id is required."}

    correct = bool(payload.get("correct", False))
    target = repair_mojibake(payload.get("target", ""))
    native = repair_mojibake(payload.get("native", ""))
    lang_code = payload.get("lang_code", "").lower()
    reward_item_slug = payload.get("reward_item_slug", "")

    word, _ = get_or_create_vocabulary_word(
        word_id,
        target=target,
        native=native,
        lang_code=lang_code,
    )
    mastery, created = WordMastery.objects.get_or_create(user=user, vocabulary_word=word)

    promoted = mastery.record_answer(correct)
    hero_xp_event = None
    hero_reward = None
    if correct:
        _, hero_xp_event, hero_reward = award_word_hero_xp(
            user,
            word_id=mastery.word_id,
            tier=mastery.tier,
            created=created,
            promoted=promoted,
        )
    earned_item_data = None
    degraded_item_data = None

    def item_payload(item):
        return {
            "slug": item.slug,
            "emoji": item.emoji,
            "name": item.name,
            "lore": item.lore,
            "rarity": item.rarity,
            "action": item.action,
        }

    if correct:
        item_qs = AdventureItem.objects.select_related("chapter", "source_phase").filter(
            word_id=word_id,
            is_degraded=False,
        )
        if reward_item_slug:
            item_qs = item_qs.filter(slug=reward_item_slug)
        else:
            item_qs = item_qs.filter(source_phase__isnull=True)
        item = next(
            (
                candidate for candidate in item_qs.order_by("source_phase__number", "order")
                if item_available_for_word_reward(user, candidate)
            ),
            None,
        )
        if item:
            _, item_created, item_reactivated = award_inventory_item(user, item)
            # Explicit section rewards are narrative promises. Return the item
            # even when it was already owned so clients can confirm the backpack
            # state instead of silently showing only the word reward.
            if reward_item_slug or item_created or item_reactivated:
                earned_item_data = item_payload(item)
            if item_created or item_reactivated:
                award_skill_xp(user, item, bonus=5)
        degraded = AdventureItem.objects.filter(word_id=word_id, is_degraded=True).first()
        if degraded:
            UserInventoryItem.objects.filter(user=user, item=degraded).delete()
    elif mastery.should_degrade:
        degraded = AdventureItem.objects.filter(word_id=word_id, is_degraded=True).first()
        if degraded:
            _, deg_created, deg_reactivated = award_inventory_item(user, degraded)
            if deg_created or deg_reactivated:
                degraded_item_data = {
                    "slug": degraded.slug,
                    "emoji": degraded.emoji,
                    "name": degraded.name,
                    "lore": degraded.lore,
                    "rarity": degraded.rarity,
                    "action": degraded.action,
                    "is_degraded": True,
                }

    return {
        "word_id": mastery.word_id,
        "target": mastery.target,
        "native": mastery.native,
        "tier": mastery.tier,
        "streak": mastery.streak,
        "error_count": mastery.error_count,
        "promoted": promoted,
        "created": created,
        "hero_xp_awarded": hero_xp_event.amount if hero_xp_event else 0,
        "hero_reward": hero_reward,
        "earned_item": earned_item_data,
        "degraded_item": degraded_item_data,
    }
