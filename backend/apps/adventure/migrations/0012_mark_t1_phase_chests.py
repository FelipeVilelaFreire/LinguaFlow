from django.db import migrations


def mark_t1_phase_chests(apps, schema_editor):
    AdventurePhase = apps.get_model("adventure", "AdventurePhase")
    for phase in AdventurePhase.objects.filter(chapter__slug__in=["es-a1-t1", "de-a1-t1", "it-a1-t1"]):
        if phase.number == 25:
            chest_tier = "lendario"
        elif phase.number % 5 == 0:
            chest_tier = "epico"
        else:
            chest_tier = "comum"
        AdventurePhase.objects.filter(pk=phase.pk).update(has_chest=True, chest_tier=chest_tier)


def unmark_t1_phase_chests(apps, schema_editor):
    AdventurePhase = apps.get_model("adventure", "AdventurePhase")
    AdventurePhase.objects.filter(chapter__slug__in=["es-a1-t1", "de-a1-t1", "it-a1-t1"]).update(
        has_chest=False,
        chest_tier="",
    )


class Migration(migrations.Migration):
    dependencies = [
        ("adventure", "0011_userchest_reward_slot"),
    ]

    operations = [
        migrations.RunPython(mark_t1_phase_chests, unmark_t1_phase_chests),
    ]
