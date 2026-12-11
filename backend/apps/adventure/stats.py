from django.db.models import Avg, Sum

from apps.progress.models import DailyStreak, WordMastery
from apps.goals.models import Goal

from .hero import apply_passive_hp_recovery, hero_rank_payload, hero_recovery_payload, xp_bounds_for_level
from .models import AdventurePhaseCompletion, AdventureSectionProgress, UserSkillMastery
from .serializers import UserSkillMasterySerializer


LEVEL_THRESHOLDS = [0, 1000, 2500, 5000, 10000, 20000, 50000]


def build_hero_stats(user) -> dict:
    goal = Goal.objects.filter(user=user, is_active=True).select_related("target_language").first()

    phases_qs = AdventurePhaseCompletion.objects.filter(user=user)
    if goal:
        phases_qs = phases_qs.filter(phase__chapter__language=goal.target_language)
    phases_completed = phases_qs.count()
    avg_score = phases_qs.aggregate(avg=Avg("score"))["avg"] or 0

    sections_qs = AdventureSectionProgress.objects.filter(user=user)
    if goal:
        sections_qs = sections_qs.filter(phase__chapter__language=goal.target_language)
    section_total = sections_qs.aggregate(total=Sum("completed_sections"))["total"] or 0

    streak_obj = DailyStreak.objects.filter(user=user).first()
    current_streak = streak_obj.current_streak if streak_obj else 0
    longest_streak = streak_obj.longest_streak if streak_obj else 0

    words_qs = WordMastery.objects.filter(user=user)
    if goal:
        words_qs = words_qs.filter(vocabulary_word__lang_code=goal.target_language.code.lower())
    total_words = words_qs.count()
    words_by_tier = {
        "bronze": words_qs.filter(tier=WordMastery.TIER_BRONZE).count(),
        "prata": words_qs.filter(tier=WordMastery.TIER_PRATA).count(),
        "ouro": words_qs.filter(tier=WordMastery.TIER_OURO).count(),
        "diamante": words_qs.filter(tier=WordMastery.TIER_DIAMANTE).count(),
        "esmeralda": words_qs.filter(tier=WordMastery.TIER_ESMERALDA).count(),
    }

    hero_profile, passive_recovered = apply_passive_hp_recovery(user)
    xp = hero_profile.xp_total
    level = hero_profile.level
    xp_current_level, xp_next_level = xp_bounds_for_level(level)

    prata_plus = words_by_tier["prata"] + words_by_tier["ouro"] + words_by_tier["diamante"] + words_by_tier["esmeralda"]
    ouro_plus = words_by_tier["ouro"] + words_by_tier["diamante"] + words_by_tier["esmeralda"]

    achievements = []
    if phases_completed >= 1:
        achievements.append({"key": "first_step", "emoji": "⚔️", "label": "Primeiro Passo", "desc": "Completou a primeira fase"})
    if phases_completed >= 10:
        achievements.append({"key": "warrior", "emoji": "🗡️", "label": "Guerreiro", "desc": "Completou 10 fases"})
    if current_streak >= 7:
        achievements.append({"key": "on_fire", "emoji": "🔥", "label": "Em Chamas", "desc": "7 dias seguidos de estudo"})
    if total_words >= 100:
        achievements.append({"key": "wordsmith", "emoji": "📚", "label": "100 Palavras", "desc": "Aprendeu 100 palavras"})
    if phases_completed >= 25:
        achievements.append({"key": "t1_survivor", "emoji": "👑", "label": "Sobrevivente T1", "desc": "Concluiu a Temporada 1"})

    skills_qs = UserSkillMastery.objects.filter(user=user)
    if goal:
        skills_qs = skills_qs.filter(skill__chapter__language=goal.target_language)

    return {
        "phases_completed": phases_completed,
        "xp": xp,
        "level": level,
        "xp_current_level": xp_current_level,
        "xp_next_level": xp_next_level,
        "hp_current": hero_profile.current_hp,
        "hp_max": hero_profile.max_hp,
        "rank": hero_rank_payload(hero_profile.xp_total),
        "passive_recovered": passive_recovered,
        **hero_recovery_payload(hero_profile),
        "current_streak": current_streak,
        "longest_streak": longest_streak,
        "total_words": total_words,
        "words_by_tier": words_by_tier,
        "attributes": {
            "vocabulario": int(prata_plus / total_words * 100) if total_words else 0,
            "gramatica": int(min(avg_score, 100)),
            "fluencia": int(ouro_plus / total_words * 100) if total_words else 0,
        },
        "skills": UserSkillMasterySerializer(
            skills_qs.select_related("skill", "skill__chapter"),
            many=True,
        ).data,
        "achievements": achievements,
    }
