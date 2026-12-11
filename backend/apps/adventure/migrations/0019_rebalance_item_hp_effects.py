from django.db import migrations


OLD_BASE_BY_TAG = {
    "bebida": 6,
    "comida": 10,
    "remedio": 22,
}

OLD_RARITY_BONUS = {
    "comum": 0,
    "raro": 4,
    "epico": 10,
    "lendario": 18,
}

NEW_BASE_BY_TAG = {
    "bebida": 4,
    "comida": 5,
    "remedio": 5,
}

NEW_RARITY_BONUS = {
    "comum": 0,
    "raro": 3,
    "epico": 7,
    "lendario": 12,
}


def old_effect(item):
    if item.is_degraded:
        return 0
    return OLD_BASE_BY_TAG.get(item.item_tag, 0) + OLD_RARITY_BONUS.get(item.rarity, 0)


def new_effect(item):
    if item.is_degraded:
        return 0
    return NEW_BASE_BY_TAG.get(item.item_tag, 0) + NEW_RARITY_BONUS.get(item.rarity, 0)


def rebalance_item_hp_effects(apps, schema_editor):
    AdventureItem = apps.get_model("adventure", "AdventureItem")
    for item in AdventureItem.objects.all():
        previous = old_effect(item)
        if item.hp_effect not in {0, previous}:
            continue
        effect = new_effect(item)
        if item.hp_effect != effect:
            item.hp_effect = effect
            item.save(update_fields=["hp_effect"])


def restore_old_item_hp_effects(apps, schema_editor):
    AdventureItem = apps.get_model("adventure", "AdventureItem")
    for item in AdventureItem.objects.all():
        current = new_effect(item)
        if item.hp_effect != current:
            continue
        effect = old_effect(item)
        item.hp_effect = effect
        item.save(update_fields=["hp_effect"])


class Migration(migrations.Migration):
    dependencies = [
        ("adventure", "0018_heroprofile_goal"),
    ]

    operations = [
        migrations.RunPython(rebalance_item_hp_effects, restore_old_item_hp_effects),
    ]
