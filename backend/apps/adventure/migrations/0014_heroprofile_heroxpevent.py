from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    dependencies = [
        ("adventure", "0013_alter_userchest_options"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.CreateModel(
            name="HeroProfile",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("xp_total", models.PositiveIntegerField(default=0)),
                ("level", models.PositiveSmallIntegerField(default=1)),
                ("max_hp", models.PositiveSmallIntegerField(default=100)),
                ("current_hp", models.PositiveSmallIntegerField(default=100)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("user", models.OneToOneField(on_delete=django.db.models.deletion.CASCADE, related_name="hero_profile", to=settings.AUTH_USER_MODEL)),
            ],
            options={
                "ordering": ["-xp_total"],
            },
        ),
        migrations.CreateModel(
            name="HeroXPEvent",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("amount", models.PositiveIntegerField()),
                ("reason", models.CharField(choices=[("word_bronze", "Word bronze"), ("word_promotion", "Word promotion"), ("phase_complete", "Phase complete"), ("boss_complete", "Boss complete"), ("item_earned", "Item earned"), ("chest_claimed", "Chest claimed")], max_length=24)),
                ("source_key", models.CharField(max_length=120)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("profile", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="xp_events", to="adventure.heroprofile")),
                ("user", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="hero_xp_events", to=settings.AUTH_USER_MODEL)),
            ],
            options={
                "ordering": ["-created_at"],
                "unique_together": {("user", "reason", "source_key")},
            },
        ),
    ]
