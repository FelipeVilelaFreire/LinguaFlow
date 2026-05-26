from apps.goals.models import Goal
from apps.progress.models import StudyDayCompletion
from apps.progress.services import record_daily_activity


def complete_study_day(user, study_day):
    goal = Goal.objects.filter(user=user, is_active=True).first()
    completion, created = StudyDayCompletion.objects.get_or_create(user=user, study_day=study_day, goal=goal)
    record_daily_activity(
        user,
        goal=goal,
        source="study",
        source_key=f"study_day:{study_day.id}",
        title=study_day.lesson.title,
        create_history=False,
    )
    if goal and created:
        phrase_count = study_day.lesson.phrases.count()
        goal.learned_phrases = min(goal.total_phrases, goal.learned_phrases + phrase_count)
        goal.completed_lessons += 1
        goal.streak_days += 1
        goal.save(update_fields=["learned_phrases", "completed_lessons", "streak_days"])
    return completion, created
