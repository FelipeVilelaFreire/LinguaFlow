import calendar
from collections import defaultdict
from datetime import date

from django.utils import timezone

from apps.progress.models import DailyGoalActivity, StudyDayCompletion

from .models import Goal


def goals_for_user(user):
    queryset = Goal.objects.select_related("source_language", "target_language", "user").order_by("-id")
    if getattr(user, "is_authenticated", False):
        return queryset.filter(user=user)
    return queryset.filter(user__isnull=True)


def current_goal_for_user(user):
    queryset = goals_for_user(user)
    return queryset.filter(is_active=True).first() or queryset.first()


def monthly_goal_history(user, *, year: int | None = None, month: int | None = None):
    today = timezone.localdate()
    year = year or today.year
    month = month or today.month
    if month < 1 or month > 12:
        raise ValueError("Invalid month.")

    _, last_day = calendar.monthrange(year, month)
    start_date = date(year, month, 1)
    end_date = date(year, month, last_day)

    goals = list(goals_for_user(user).order_by("-is_active", "-id"))
    completions = (
        StudyDayCompletion.objects.filter(
            user=user,
            completed_at__date__gte=start_date,
            completed_at__date__lte=end_date,
        )
        .select_related("goal", "study_day", "study_day__lesson")
        .order_by("completed_at")
    )
    completions_by_goal_and_day = defaultdict(list)
    for completion in completions:
        if not completion.goal_id:
            continue
        completed_day = timezone.localtime(completion.completed_at).date().isoformat()
        completions_by_goal_and_day[(completion.goal_id, completed_day)].append(
            {
                "id": completion.id,
                "lesson_title": completion.study_day.lesson.title,
                "study_day": completion.study_day.day_number,
                "source": "study",
                "completed_at": completion.completed_at,
            }
        )

    activities = (
        DailyGoalActivity.objects.filter(
            user=user,
            activity_date__gte=start_date,
            activity_date__lte=end_date,
        )
        .select_related("goal")
        .order_by("created_at")
    )
    for activity in activities:
        if not activity.goal_id:
            continue
        completions_by_goal_and_day[(activity.goal_id, activity.activity_date.isoformat())].append(
            {
                "id": activity.id,
                "lesson_title": activity.title or activity.get_source_display(),
                "study_day": None,
                "source": activity.source,
                "completed_at": activity.created_at,
            }
        )

    return {
        "year": year,
        "month": month,
        "last_day": last_day,
        "goals": goals,
        "completions_by_goal_and_day": completions_by_goal_and_day,
    }

