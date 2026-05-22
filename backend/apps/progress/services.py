from datetime import timedelta

from django.core.exceptions import ObjectDoesNotExist
from django.utils import timezone

from apps.core.utils import optional_user
from apps.learning.models import Phrase

from .models import Favorite, UserProgress


def next_interval(current_interval: int, correct_count: int) -> int:
    if correct_count <= 1:
        return 1
    if correct_count == 2:
        return 3
    if correct_count == 3:
        return 7
    return min(30, max(14, current_interval * 2))


def favorite_phrase(user, phrase_id):
    try:
        phrase = Phrase.objects.get(id=phrase_id)
    except Phrase.DoesNotExist as exc:
        raise ObjectDoesNotExist("Phrase not found.") from exc
    return Favorite.objects.get_or_create(user=optional_user(user), phrase=phrase)


def mark_phrase_progress(user, *, phrase_id, is_correct: bool, answer: str):
    try:
        phrase = Phrase.objects.get(id=phrase_id)
    except Phrase.DoesNotExist as exc:
        raise ObjectDoesNotExist("Phrase not found.") from exc
    progress, _ = UserProgress.objects.get_or_create(user=optional_user(user), phrase=phrase)

    if is_correct:
        progress.correct_count += 1
        progress.interval_days = next_interval(progress.interval_days, progress.correct_count)
        progress.status = UserProgress.STATUS_MASTERED if progress.correct_count >= 4 else UserProgress.STATUS_LEARNING
    else:
        progress.incorrect_count += 1
        progress.interval_days = 1
        progress.status = UserProgress.STATUS_LEARNING

    progress.last_answer = answer[:255]
    progress.review_due = timezone.localdate() + timedelta(days=progress.interval_days)
    progress.save(
        update_fields=[
            "correct_count",
            "incorrect_count",
            "interval_days",
            "status",
            "last_answer",
            "review_due",
            "updated_at",
        ]
    )
    return progress
