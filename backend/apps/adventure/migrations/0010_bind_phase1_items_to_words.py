from django.db import migrations


def bind_phase1_items_to_words(apps, schema_editor):
    AdventureItem = apps.get_model("adventure", "AdventureItem")
    bindings = {
        "pan_fresco": "es_gracias",
        "manzana_del_campo": "es_manzana",
        "agua_del_pozo": "es_agua",
    }
    for slug, word_id in bindings.items():
        AdventureItem.objects.filter(slug=slug, word_id="").update(word_id=word_id)


def unbind_phase1_items_from_words(apps, schema_editor):
    AdventureItem = apps.get_model("adventure", "AdventureItem")
    AdventureItem.objects.filter(slug__in=[
        "pan_fresco",
        "manzana_del_campo",
        "agua_del_pozo",
    ]).update(word_id="")


class Migration(migrations.Migration):
    dependencies = [
        ("adventure", "0009_alter_userchest_chest_tier_and_more"),
    ]

    operations = [
        migrations.RunPython(bind_phase1_items_to_words, unbind_phase1_items_from_words),
    ]
