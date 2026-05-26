from django.db import migrations, models


def zero_used_inventory_quantity(apps, schema_editor):
    UserInventoryItem = apps.get_model("adventure", "UserInventoryItem")
    UserInventoryItem.objects.filter(is_used=True).update(quantity=0)


class Migration(migrations.Migration):

    dependencies = [
        ("adventure", "0016_adventureitem_hp_effect_herohpevent"),
    ]

    operations = [
        migrations.AddField(
            model_name="userinventoryitem",
            name="quantity",
            field=models.PositiveIntegerField(default=1),
        ),
        migrations.AddField(
            model_name="userinventoryitem",
            name="used_count",
            field=models.PositiveIntegerField(default=0),
        ),
        migrations.RunPython(zero_used_inventory_quantity, migrations.RunPython.noop),
    ]
