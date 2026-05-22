from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("adventure", "0010_bind_phase1_items_to_words"),
    ]

    operations = [
        migrations.AddField(
            model_name="userchest",
            name="reward_slot",
            field=models.PositiveSmallIntegerField(default=1),
        ),
        migrations.AlterUniqueTogether(
            name="userchest",
            unique_together={("user", "phase", "reward_slot")},
        ),
    ]
