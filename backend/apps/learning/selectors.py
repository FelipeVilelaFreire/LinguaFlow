from django.db.models import Count, Prefetch

from apps.goals.models import Goal

from .models import Phrase, Scenario, StudyDay, StudyModule


def phrases_query(*, category=None, scenario=None):
    queryset = Phrase.objects.select_related("source_language", "target_language", "scenario").order_by("id")
    if category:
        queryset = queryset.filter(category__iexact=category)
    if scenario:
        queryset = queryset.filter(scenario__slug=scenario)
    return queryset


def scenarios_query():
    return Scenario.objects.annotate(phrase_count=Count("phrases")).order_by("title")


def modules_for_language(user, lang_code=None):
    if not lang_code and getattr(user, "is_authenticated", False):
        goal = Goal.objects.filter(user=user, is_active=True).first()
        if goal and goal.target_language:
            lang_code = goal.target_language.code
    if not lang_code:
        return StudyModule.objects.none()
    lesson_qs = Scenario.objects.annotate(phrase_count=Count("phrases")).order_by("order")
    return (
        StudyModule.objects.filter(lang_code=lang_code)
        .prefetch_related(Prefetch("scenarios", queryset=lesson_qs))
        .order_by("order")
    )


def study_days_query():
    return StudyDay.objects.select_related("lesson", "lesson__scenario").prefetch_related(
        "lesson__phrases",
        "lesson__phrases__source_language",
        "lesson__phrases__target_language",
    )


def active_study_day_for_user(user):
    goal = Goal.objects.filter(user=user, is_active=True).first() if getattr(user, "is_authenticated", False) else None
    day_number = (goal.completed_lessons + 1) if goal else 1
    queryset = study_days_query()
    if goal:
        queryset = queryset.filter(
            lesson__phrases__source_language=goal.source_language,
            lesson__phrases__target_language=goal.target_language,
            lesson__phrases__difficulty=goal.target_level,
        ).distinct()
    active_queryset = queryset.filter(is_active=True)
    return active_queryset.filter(day_number=day_number).first() or active_queryset.first()

