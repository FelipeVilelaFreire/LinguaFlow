from django.db import migrations


def rebalance_unclaimed_legendary_chests(apps, schema_editor):
    UserChest = apps.get_model("adventure", "UserChest")
    qs = (
        UserChest.objects
        .select_related("phase")
        .filter(chest_tier="lendario", status__in=["stored", "opening", "ready"])
        .exclude(phase__is_boss=True)
        .exclude(phase__number=25)
    )
    for chest in qs:
        chest.chest_tier = "epico" if chest.phase_score >= 90 else "raro"
        chest.save(update_fields=["chest_tier"])


class Migration(migrations.Migration):
    dependencies = [
        ("adventure", "0019_rebalance_item_hp_effects"),
    ]

    operations = [
        migrations.RunPython(rebalance_unclaimed_legendary_chests, migrations.RunPython.noop),
    ]
