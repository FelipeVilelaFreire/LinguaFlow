import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


def backfill_hero_profile_goals(apps, schema_editor):
    Goal = apps.get_model('goals', 'Goal')
    HeroProfile = apps.get_model('adventure', 'HeroProfile')
    
    for profile in HeroProfile.objects.all():
        goals = Goal.objects.filter(user=profile.user)
        active_goal = goals.filter(is_active=True).first() or goals.first()
        if active_goal:
            if not HeroProfile.objects.filter(goal=active_goal).exists():
                profile.goal = active_goal
                profile.save(update_fields=['goal'])
            else:
                profile.delete()


class Migration(migrations.Migration):

    dependencies = [
        ("adventure", "0017_userinventoryitem_quantity"),
        ("goals", "0003_goal_current_level"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name="heroprofile",
            name="goal",
            field=models.OneToOneField(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="hero_profile",
                to="goals.goal",
            ),
        ),
        migrations.AlterField(
            model_name="heroprofile",
            name="user",
            field=models.ForeignKey(
                on_delete=django.db.models.deletion.CASCADE,
                related_name="hero_profiles",
                to=settings.AUTH_USER_MODEL,
            ),
        ),
        migrations.RunPython(backfill_hero_profile_goals, migrations.RunPython.noop),
        migrations.AlterUniqueTogether(
            name="heroprofile",
            unique_together={("user", "goal")},
        ),
    ]
