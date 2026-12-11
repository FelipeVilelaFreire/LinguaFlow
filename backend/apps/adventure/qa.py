from importlib import import_module
from typing import Any

from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .chests import CHEST_DROP_RATES, CHEST_OPENING_SLOTS, CHEST_TIER_RANK, CHEST_UNLOCK_MINUTES, chest_tier_weights


SUPPORTED_LANGUAGES = {
    "ES": {"label": "QA Espanhol", "module": "es"},
    "DE": {"label": "QA Alemao", "module": "de"},
    "IT": {"label": "QA Italiano", "module": "it"},
}


SECTION_SEQUENCE = [
    "narrativa",
    "revisao_srs",
    "gramatica_narrativa",
    "pratica_aplicada",
    "reforco",
    "obstaculo",
]


class AdventureQAViewSet(viewsets.GenericViewSet):
    """Read-only Adventure seed QA helpers. These endpoints never mutate user progress."""

    permission_classes = [IsAuthenticated]

    @action(detail=False, methods=["get"], url_path="seed-catalog")
    def seed_catalog(self, request):
        language = (request.query_params.get("language") or "").upper()
        languages = [language] if language else list(SUPPORTED_LANGUAGES.keys())

        unknown = [code for code in languages if code not in SUPPORTED_LANGUAGES]
        if unknown:
            return Response(
                {"detail": f"Unsupported language: {', '.join(unknown)}"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        catalog = [_build_language_catalog(code) for code in languages]
        return Response({
            "languages": catalog,
            "summary": _build_catalog_summary(catalog),
            "chest_rules": _build_chest_rules(),
        })


def _build_language_catalog(language_code: str) -> dict[str, Any]:
    language = SUPPORTED_LANGUAGES[language_code]
    module_name = language["module"]
    phases_meta = import_module(f"apps.adventure.seeds.{module_name}.phases_meta").PHASES
    items_module = import_module(f"apps.adventure.seeds.{module_name}.items")
    chest_phases = getattr(items_module, "CHEST_PHASES", {})
    boss_rewards = getattr(items_module, "BOSS_REWARDS", [])

    phases = []
    totals = {
        "phases": 0,
        "sections": 0,
        "bosses": 0,
        "chest_phases": 0,
        "chest_slots": 0,
        "item_moments": 0,
        "skill_checks": 0,
        "reward_items": 0,
        "words": 0,
        "characters": 0,
        "warnings": 0,
    }
    all_words: set[str] = set()
    all_characters: set[str] = set()

    for meta in phases_meta:
        phase_number = int(meta["number"])
        sections = _load_phase_sections(module_name, phase_number)
        phase_summary = _summarize_phase(
            meta=meta,
            sections=sections,
            chest_tier=chest_phases.get(phase_number, ""),
            boss_rewards=boss_rewards if phase_number == 25 else [],
        )
        phases.append(phase_summary)

        totals["phases"] += 1
        totals["sections"] += len(sections)
        totals["bosses"] += 1 if phase_summary["is_boss"] else 0
        totals["chest_phases"] += 1 if phase_summary["has_chest"] else 0
        totals["chest_slots"] += phase_summary["chest_count"]
        totals["item_moments"] += phase_summary["markers"]["item_moments"]
        totals["skill_checks"] += phase_summary["markers"]["skill_checks"]
        totals["reward_items"] += phase_summary["markers"]["reward_items"]
        totals["warnings"] += len(phase_summary["warnings"])
        all_words.update(phase_summary["word_ids"])
        all_characters.update(phase_summary["characters"])

    totals["words"] = len(all_words)
    totals["characters"] = len(all_characters)

    return {
        "code": language_code,
        "label": language["label"],
        "module": module_name,
        "totals": totals,
        "phases": phases,
    }


def _load_phase_sections(module_name: str, phase_number: int) -> list[dict[str, Any]]:
    phase_module = import_module(f"apps.adventure.seeds.{module_name}.phases.f{phase_number:02d}")
    return list(getattr(phase_module, "SECTIONS", []))


def _summarize_phase(
    *,
    meta: dict[str, Any],
    sections: list[dict[str, Any]],
    chest_tier: str,
    boss_rewards: list[dict[str, Any]],
) -> dict[str, Any]:
    phase_number = int(meta["number"])
    phase_type = meta.get("phase_type", "")
    is_boss = phase_type == "boss"
    has_chest = bool(chest_tier)
    section_summaries = []
    word_ids: set[str] = set()
    characters: set[str] = set()
    warnings = []
    phase_markers = {
        "item_moments": 0,
        "skill_checks": 0,
        "reward_items": 0,
        "flagged_steps": 0,
        "questions": 0,
        "vocab_lists": 0,
    }

    if len(sections) != 6:
        warnings.append(f"expected 6 sections, found {len(sections)}")

    section_numbers = []
    for index, section in enumerate(sections):
        summary = _summarize_section(section)
        section_summaries.append(summary)
        section_numbers.append(summary["section_number"])
        word_ids.update(summary["word_ids"])
        characters.update(summary["characters"])
        for key in phase_markers:
            phase_markers[key] += summary["markers"][key]

        expected_type = SECTION_SEQUENCE[index] if index < len(SECTION_SEQUENCE) else ""
        if expected_type and summary["section_type"] != expected_type:
            warnings.append(
                f"section {summary['section_number']} expected {expected_type}, found {summary['section_type']}"
            )

    expected_numbers = list(range(1, len(sections) + 1))
    if section_numbers != expected_numbers:
        warnings.append(f"section numbers are {section_numbers}, expected {expected_numbers}")

    boss_reward_slugs = [item.get("slug", "") for item in boss_rewards if item.get("slug")]

    return {
        "number": phase_number,
        "title": meta.get("title", ""),
        "phase_type": phase_type,
        "is_boss": is_boss,
        "scenario_slug": meta.get("scenario_slug", ""),
        "phrase_count": meta.get("phrase_count", 0),
        "key_words": meta.get("key_words", []),
        "has_chest": has_chest,
        "chest_tier": chest_tier,
        "chest_count": _seed_chest_count(phase_number, has_chest),
        "boss_reward_slugs": boss_reward_slugs,
        "markers": phase_markers,
        "word_ids": sorted(word_ids),
        "characters": sorted(characters),
        "sections": section_summaries,
        "warnings": warnings,
    }


def _summarize_section(section: dict[str, Any]) -> dict[str, Any]:
    content = section.get("content") or {}
    steps = []
    for key in ("beats", "steps", "exercises"):
        value = content.get(key, [])
        if isinstance(value, list):
            steps.extend(value)

    markers = {
        "item_moments": 0,
        "skill_checks": 0,
        "reward_items": 0,
        "flagged_steps": 0,
        "questions": 0,
        "vocab_lists": 0,
    }
    word_ids: set[str] = set()
    characters: set[str] = set()
    reward_item_slugs: set[str] = set()
    item_tags: set[str] = set()
    skills: set[str] = set()
    step_kinds: dict[str, int] = {}

    recap = content.get("recap") or {}
    if isinstance(recap, dict):
        for character in recap.get("characters", []) or []:
            if character:
                characters.add(str(character))

    for step in steps:
        if not isinstance(step, dict):
            continue
        kind = step.get("kind", "")
        if kind:
            step_kinds[kind] = step_kinds.get(kind, 0) + 1
        if kind == "item_moment":
            markers["item_moments"] += 1
            tag = step.get("requires_item_tag") or step.get("uses_item_tag") or step.get("item_tag")
            if tag:
                item_tags.add(str(tag))
        if kind == "skill_check":
            markers["skill_checks"] += 1
            if step.get("skill"):
                skills.add(str(step["skill"]))
            if step.get("uses_item_tag"):
                item_tags.add(str(step["uses_item_tag"]))
        if kind == "multiple_choice":
            markers["questions"] += 1
        if kind == "vocab_list":
            markers["vocab_lists"] += 1
        if step.get("reward_item_slug"):
            markers["reward_items"] += 1
            reward_item_slugs.add(str(step["reward_item_slug"]))
        if step.get("if_flag") or step.get("if_not_flag"):
            markers["flagged_steps"] += 1
        if step.get("word_id"):
            word_ids.add(str(step["word_id"]))
        if step.get("npc"):
            characters.add(str(step["npc"]))
        if isinstance(step.get("items"), list):
            for item in step["items"]:
                if isinstance(item, dict) and item.get("word_id"):
                    word_ids.add(str(item["word_id"]))

    return {
        "section_number": section.get("section_number", 0),
        "section_type": section.get("section_type", ""),
        "markers": markers,
        "word_ids": sorted(word_ids),
        "characters": sorted(characters),
        "reward_item_slugs": sorted(reward_item_slugs),
        "item_tags": sorted(item_tags),
        "skills": sorted(skills),
        "step_kinds": step_kinds,
        "step_count": len(steps),
        "has_recap": bool(recap),
    }


def _seed_chest_count(phase_number: int, has_chest: bool) -> int:
    if not has_chest:
        return 0
    if phase_number == 25:
        return 4
    if phase_number % 5 == 0:
        return 2
    return 1


def _build_catalog_summary(catalog: list[dict[str, Any]]) -> dict[str, int]:
    summary = {
        "languages": len(catalog),
        "phases": 0,
        "sections": 0,
        "bosses": 0,
        "chest_phases": 0,
        "chest_slots": 0,
        "item_moments": 0,
        "skill_checks": 0,
        "reward_items": 0,
        "warnings": 0,
    }
    for language in catalog:
        totals = language["totals"]
        for key in summary:
            if key != "languages":
                summary[key] += totals.get(key, 0)
    return summary


def _build_chest_rules() -> dict[str, Any]:
    def tier_weight_payload(*, is_boss: bool, phase_number: int, score: int) -> dict[str, int]:
        phase = type("PhaseStub", (), {"is_boss": is_boss, "number": phase_number})()
        return dict(zip(*chest_tier_weights(phase, score)))

    tiers = []
    for tier, rank in sorted(CHEST_TIER_RANK.items(), key=lambda item: item[1]):
        tiers.append({
            "tier": tier,
            "rank": rank,
            "unlock_minutes": CHEST_UNLOCK_MINUTES.get(tier, 0),
            "drop_rates": CHEST_DROP_RATES.get(tier, {}),
        })
    return {
        "opening_slots": CHEST_OPENING_SLOTS,
        "tier_weights": {
            "normal_perfect": tier_weight_payload(is_boss=False, phase_number=1, score=100),
            "normal_high": tier_weight_payload(is_boss=False, phase_number=1, score=90),
            "final_perfect": tier_weight_payload(is_boss=True, phase_number=25, score=100),
            "final_high": tier_weight_payload(is_boss=True, phase_number=25, score=90),
        },
        "tiers": tiers,
    }
