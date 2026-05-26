from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    dependencies = [
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
        ("goals", "0003_goal_current_level"),
        ("progress", "0009_vocabularyword_wordmastery_word"),
    ]

    operations = [
        migrations.CreateModel(
            name="DailyGoalActivity",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("activity_date", models.DateField()),
                ("source", models.CharField(choices=[("study", "Study"), ("adventure_section", "Adventure section"), ("adventure_phase", "Adventure phase")], max_length=24)),
                ("source_key", models.CharField(blank=True, default="", max_length=120)),
                ("title", models.CharField(blank=True, default="", max_length=160)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("goal", models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name="daily_activities", to="goals.goal")),
                ("user", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="daily_goal_activities", to=settings.AUTH_USER_MODEL)),
            ],
            options={
                "db_table": "progress_dailygoalactivity",
                "ordering": ["-activity_date", "-created_at"],
                "unique_together": {("user", "goal", "activity_date", "source", "source_key")},
            },
        ),
    ]
