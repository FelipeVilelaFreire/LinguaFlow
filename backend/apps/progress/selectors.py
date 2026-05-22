from .models import Favorite, UserProgress


def favorites_for_user(user):
    queryset = Favorite.objects.select_related(
        "phrase",
        "phrase__source_language",
        "phrase__target_language",
        "phrase__scenario",
    ).order_by("-created_at")
    if getattr(user, "is_authenticated", False):
        return queryset.filter(user=user)
    return queryset.filter(user__isnull=True)


def progress_for_user(user):
    queryset = UserProgress.objects.select_related(
        "phrase",
        "phrase__source_language",
        "phrase__target_language",
        "phrase__scenario",
    ).order_by("-updated_at")
    if getattr(user, "is_authenticated", False):
        return queryset.filter(user=user)
    return queryset.filter(user__isnull=True)

