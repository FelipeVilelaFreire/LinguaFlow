from django.utils import timezone

from apps.learning.models import Language, Phrase

from .models import Goal
from .selectors import goals_for_user


def create_onboarding_goal(user, data):
    source = Language.objects.get(code=data["source_language"].upper())
    target = Language.objects.get(code=data["target_language"].upper())
    total_phrases = (
        Phrase.objects.filter(
            source_language=source,
            target_language=target,
            difficulty=data["target_level"],
        ).count()
        or 300
    )
    Goal.objects.filter(user=user).update(is_active=False)
    return Goal.objects.create(
        user=user,
        source_language=source,
        target_language=target,
        current_level=data.get("current_level", "NONE"),
        target_level=data["target_level"],
        duration_days=data["duration_days"],
        start_date=timezone.localdate(),
        total_phrases=total_phrases,
        study_weekdays=data["study_weekdays"],
        session_minutes=data["session_minutes"],
        is_active=True,
    )


def activate_goal(user, goal):
    Goal.objects.filter(user=user).update(is_active=False)
    goal.is_active = True
    goal.save(update_fields=["is_active"])
    return goal


def delete_goal_and_pick_next(user, goal):
    was_active = goal.is_active
    goal.delete()
    if not was_active:
        return None
    next_goal = goals_for_user(user).first()
    if next_goal:
        next_goal.is_active = True
        next_goal.save(update_fields=["is_active"])
    return next_goal
