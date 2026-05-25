from django.db import migrations


LEVEL_THRESHOLDS = [0, 100, 260, 520, 900, 1400, 2100, 3000, 4200, 5600]

TIER_XP = {
    "bronze": 5,
    "prata": 15,
    "ouro": 33,
    "diamante": 63,
    "esmeralda": 113,
}


def level_for_xp(xp):
    level = 1
    for index, threshold in enumerate(LEVEL_THRESHOLDS):
        if xp >= threshold:
            level = index + 1
        else:
            break
    return level


def add_event(HeroXPEvent, user_id, profile, amount, reason, source_key):
    event, created = HeroXPEvent.objects.get_or_create(
        user_id=user_id,
        reason=reason,
        source_key=source_key,
        defaults={"profile": profile, "amount": amount},
    )
    return event.amount if created else 0


def backfill_hero_xp(apps, schema_editor):
    HeroProfile = apps.get_model("adventure", "HeroProfile")
    HeroXPEvent = apps.get_model("adventure", "HeroXPEvent")
    WordMastery = apps.get_model("progress", "WordMastery")
    AdventurePhaseCompletion = apps.get_model("adventure", "AdventurePhaseCompletion")
    UserInventoryItem = apps.get_model("adventure", "UserInventoryItem")
    UserChest = apps.get_model("adventure", "UserChest")

    user_ids = set(WordMastery.objects.values_list("user_id", flat=True))
    user_ids.update(AdventurePhaseCompletion.objects.values_list("user_id", flat=True))
    user_ids.update(UserInventoryItem.objects.values_list("user_id", flat=True))
    user_ids.update(UserChest.objects.values_list("user_id", flat=True))

    for user_id in user_ids:
        profile, _ = HeroProfile.objects.get_or_create(user_id=user_id)
        awarded = 0

        for mastery in WordMastery.objects.filter(user_id=user_id).select_related("vocabulary_word"):
            word_id = mastery.vocabulary_word.word_id
            awarded += add_event(HeroXPEvent, user_id, profile, TIER_XP.get(mastery.tier, 5), "word_bronze", word_id)

        for completion in AdventurePhaseCompletion.objects.filter(user_id=user_id).select_related("phase"):
            amount = 200 if completion.phase.is_boss else 80
            reason = "boss_complete" if completion.phase.is_boss else "phase_complete"
            awarded += add_event(HeroXPEvent, user_id, profile, amount, reason, f"phase:{completion.phase_id}")

        for inventory in UserInventoryItem.objects.filter(user_id=user_id):
            awarded += add_event(HeroXPEvent, user_id, profile, 15, "item_earned", f"item:{inventory.item_id}")

        for chest in UserChest.objects.filter(user_id=user_id, status="claimed"):
            awarded += add_event(HeroXPEvent, user_id, profile, 25, "chest_claimed", f"chest:{chest.id}")

        if awarded:
            profile.xp_total += awarded
            profile.level = level_for_xp(profile.xp_total)
            profile.max_hp = 100 + (profile.level - 1) * 8
            profile.current_hp = profile.max_hp
            profile.save(update_fields=["xp_total", "level", "max_hp", "current_hp", "updated_at"])


class Migration(migrations.Migration):

    dependencies = [
        ("adventure", "0014_heroprofile_heroxpevent"),
        ("progress", "0009_vocabularyword_wordmastery_word"),
    ]

    operations = [
        migrations.RunPython(backfill_hero_xp, migrations.RunPython.noop),
    ]
