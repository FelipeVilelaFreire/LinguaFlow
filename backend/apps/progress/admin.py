from django.contrib import admin

from .models import Favorite, StudyDayCompletion, UserProgress, VocabularyWord, WordMastery


@admin.register(StudyDayCompletion)
class StudyDayCompletionAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "goal", "study_day", "completed_at")
    list_filter = ("completed_at", "goal")
    search_fields = ("user__username", "user__email", "study_day__lesson__title")
    autocomplete_fields = ("user", "goal", "study_day")
    ordering = ("-completed_at",)


@admin.register(UserProgress)
class UserProgressAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "phrase", "status", "updated_at")
    list_filter = ("status", "updated_at")
    search_fields = ("user__username", "user__email", "phrase__source_text", "phrase__target_text")
    autocomplete_fields = ("user", "phrase")
    ordering = ("-updated_at",)


@admin.register(Favorite)
class FavoriteAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "phrase", "created_at")
    list_filter = ("created_at",)
    search_fields = ("user__username", "user__email", "phrase__source_text", "phrase__target_text")
    autocomplete_fields = ("user", "phrase")
    ordering = ("-created_at",)


@admin.register(VocabularyWord)
class VocabularyWordAdmin(admin.ModelAdmin):
    list_display = ("word_id", "lang_code", "target", "native", "level", "is_active")
    list_filter = ("lang_code", "level", "is_active")
    search_fields = ("word_id", "target", "native")
    ordering = ("lang_code", "word_id")


@admin.register(WordMastery)
class WordMasteryAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "vocabulary_word", "tier", "streak", "error_count", "last_seen_at")
    list_filter = ("tier", "vocabulary_word__lang_code")
    search_fields = (
        "user__username",
        "user__email",
        "vocabulary_word__word_id",
        "vocabulary_word__target",
        "vocabulary_word__native",
    )
    autocomplete_fields = ("user", "vocabulary_word")
    ordering = ("-last_seen_at",)
