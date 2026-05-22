"""
Seed ES A1 T1 · "El Pueblo de San Cristóbal" — todas as 25 fases.

Cria/atualiza: chapter, cenários, frases, personagens, itens e fases 1–25.
As seções de cada fase vivem em seeds separados (seed_es_sections, seed_es_f2_sections, etc.)

Uso: python manage.py seed_es_full
"""
from django.core.management.base import BaseCommand

from apps.adventure.models import (
    AdventureCharacter,
    AdventureChapter,
    AdventureItem,
    AdventurePhase,
    AdventureSkill,
)
from apps.learning.models import Language, Phrase, Scenario

from apps.adventure.seeds.skills import seed_chapter_skills, sync_chapter_item_skills
from .scenarios import SCENARIOS
from .phrases import PHRASES
from .phases_meta import PHASES
from .characters import CHARACTERS
from .items import PHASE1_ITEMS, CHEST_POOL, DEGRADED, CHEST_PHASES, BOSS_REWARDS



# ═══════════════════════════════════════════════════════════════════════════════
# COMMAND
# ═══════════════════════════════════════════════════════════════════════════════

class Command(BaseCommand):
    help = "Seed ES A1 T1 — El Pueblo, fases 1-25"

    def handle(self, *args, **options):
        self.stdout.write("\n📦 Iniciando seed ES A1 T1 — El Pueblo (fases 1-25)\n")

        # ── 1. Idiomas ────────────────────────────────────────────────────────
        pt, _ = Language.objects.get_or_create(code="PT", defaults={"name": "Português", "is_ready": False})
        es, created = Language.objects.get_or_create(code="ES", defaults={"name": "Español", "is_ready": True})
        if not created:
            Language.objects.filter(code="ES").update(is_ready=True)
        self.stdout.write("  ✓ Idiomas: PT, ES")

        # ── 2. Cenários ───────────────────────────────────────────────────────
        scenario_objs: dict[str, Scenario] = {}
        for slug, title, description in SCENARIOS:
            obj, _ = Scenario.objects.get_or_create(
                slug=slug, defaults={"title": title, "description": description}
            )
            scenario_objs[slug] = obj
        self.stdout.write(f"  ✓ Cenários: {len(scenario_objs)} criados/existentes")

        # ── 3. Frases PT→ES ───────────────────────────────────────────────────
        phrase_count = 0
        for source_text, target_text, scenario_slug in PHRASES:
            _, created = Phrase.objects.get_or_create(
                source_language=pt,
                target_language=es,
                source_text=source_text,
                target_text=target_text,
                defaults={"scenario": scenario_objs[scenario_slug], "difficulty": "A1"},
            )
            if created:
                phrase_count += 1
        self.stdout.write(f"  ✓ Frases PT→ES: {phrase_count} novas ({len(PHRASES)} total)")

        # ── 4. Chapter ────────────────────────────────────────────────────────
        chapter, _ = AdventureChapter.objects.update_or_create(
            slug="es-a1-t1",
            defaults={
                "language":           es,
                "level":              "A1",
                "order":              1,
                "title":              "El Pueblo",
                "subtitle":           "T1 · A chegada",
                "background":         "es_pueblo",
                "boss_name":          "El Jefe del Pueblo",
                "boss_intro": (
                    "O senhor do pueblo. Ninguém passa pela Ciudad de la Plata "
                    "sem o seu sello — e ele não dá sellos de graça."
                ),
                "reward_name":        "Sello del Pueblo",
                "reward_description": (
                    "Impresso em cera vermelha. Prova que você sobreviveu ao Pueblo "
                    "e conhece as suas regras."
                ),
            },
        )
        self.stdout.write(f"  ✓ Chapter: {chapter.slug}")

        # ── 5. Fases ──────────────────────────────────────────────────────────
        skill_defs = [
            {"slug": "armas", "name": "Armas", "description": "Combate com ferramentas e armas.", "category": AdventureSkill.CATEGORY_COMBATE, "emoji": "W", "base_power": 12},
            {"slug": "sustento", "name": "Sustento", "description": "Comida e recursos de sobrevivencia.", "category": AdventureSkill.CATEGORY_SOBREVIVENCIA, "emoji": "S", "base_power": 10},
            {"slug": "agua", "name": "Agua", "description": "Agua, sede e resistencia.", "category": AdventureSkill.CATEGORY_SOBREVIVENCIA, "emoji": "A", "base_power": 10},
            {"slug": "cura", "name": "Cura", "description": "Remedios, ervas e protecao do corpo.", "category": AdventureSkill.CATEGORY_SUPORTE, "emoji": "C", "base_power": 14},
            {"slug": "persuasao", "name": "Persuasion", "description": "Moedas, documentos e autoridade social.", "category": AdventureSkill.CATEGORY_SOCIAL, "emoji": "P", "base_power": 12},
            {"slug": "investigacion", "name": "Investigacion", "description": "Pistas, mapas, cartas e memoria.", "category": AdventureSkill.CATEGORY_INVESTIGACAO, "emoji": "I", "base_power": 12},
        ]
        skills = seed_chapter_skills(chapter, skill_defs)

        def sync_item_skills():
            sync_chapter_item_skills(chapter, skills, skill_defs)

        phase_map: dict[int, AdventurePhase] = {}
        for p in PHASES:
            phase_obj, _ = AdventurePhase.objects.update_or_create(
                chapter=chapter,
                number=p["number"],
                defaults={
                    "title":           p["title"],
                    "narrative_intro": p["narrative_intro"],
                    "narrative_outro": p["narrative_outro"],
                    "key_words":       p["key_words"],
                    "scenario_slug":   p["scenario_slug"],
                    "phrase_count":    p["phrase_count"],
                    "phase_type":      p["phase_type"],
                },
            )
            phase_map[p["number"]] = phase_obj
        self.stdout.write(f"  ✓ Fases: {len(PHASES)}")

        # ── 6. Personagens ────────────────────────────────────────────────────
        char_map: dict[str, AdventureCharacter] = {}
        for slug, name, role, emoji, ctype, lang_bridge, first_phase_num, order, description, quote in CHARACTERS:
            char_obj, _ = AdventureCharacter.objects.update_or_create(
                chapter=chapter,
                slug=slug,
                defaults={
                    "name":           name,
                    "role":           role,
                    "emoji":          emoji,
                    "character_type": ctype,
                    "description":    description,
                    "quote":          quote,
                    "lang_bridge":    lang_bridge,
                    "first_phase":    phase_map[first_phase_num],
                    "order":          order,
                },
            )
            char_map[slug] = char_obj
        self.stdout.write(f"  ✓ Personagens: {len(CHARACTERS)}")

        # ── 7. Itens ──────────────────────────────────────────────────────────
        # Mochila Fase 1 = bolsa de viajante de verdade. Itens cotidianos que
        # mapeiam aos momentos da fase. Cada item reforça vocab (pan, manzana,
        # agua) e ancora um beat narrativo. Sem item lendário/épico aqui — esses
        # ficam pra fases avançadas (boss, marcos emocionais).

        # Remove sombrero antigo se existir (foi substituído pelos itens diários)
        AdventureItem.objects.filter(chapter=chapter, slug="sombrero_viejo").delete()

        created_count = 0
        for item_data in PHASE1_ITEMS:
            source_char_slug = item_data.get("source_character_slug")
            source_char = char_map.get(source_char_slug) if source_char_slug else None
            _, created = AdventureItem.objects.update_or_create(
                chapter=chapter,
                slug=item_data["slug"],
                defaults={
                    "emoji":            item_data["emoji"],
                    "name":             item_data["name"],
                    "lore":             item_data["lore"],
                    "rarity":           AdventureItem.RARITY_COMUM,
                    "action":           item_data.get("action", AdventureItem.ACTION_EXAMINAR),
                    "word_id":          item_data.get("word_id", ""),
                    "item_tag":         item_data.get("item_tag", ""),
                    "source_phase":     phase_map[1],
                    "source_character": source_char,
                    "order":            item_data["order"],
                },
            )
            if created:
                created_count += 1
        self.stdout.write(f"  ✓ Itens: {len(PHASE1_ITEMS)} (cotidiano) — {created_count} novos")
        chest_created = 0
        for item_data in CHEST_POOL:
            _, created = AdventureItem.objects.update_or_create(
                chapter=chapter, slug=item_data["slug"],
                defaults={
                    "emoji":    item_data["emoji"],
                    "name":     item_data["name"],
                    "lore":     item_data["lore"],
                    "rarity":   item_data["rarity"],
                    "action":   AdventureItem.ACTION_EXAMINAR,
                    "word_id":  "",
                    "item_tag": item_data["tag"],
                    # Sem source_phase — só entram via baú
                },
            )
            if created:
                chest_created += 1
        self.stdout.write(f"  ✓ Pool de baú: {len(CHEST_POOL)} itens — {chest_created} novos")
        deg_created = 0
        for d in DEGRADED:
            pleno = AdventureItem.objects.filter(chapter=chapter, slug=d["of"]).first()
            if not pleno:
                continue
            _, created = AdventureItem.objects.update_or_create(
                chapter=chapter, slug=d["slug"],
                defaults={
                    "emoji":       d["emoji"],
                    "name":        d["name"],
                    "lore":        d["lore"],
                    "rarity":      AdventureItem.RARITY_COMUM,
                    "action":      AdventureItem.ACTION_USAR,
                    "word_id":     pleno.word_id,
                    "item_tag":    pleno.item_tag,
                    "is_degraded": True,
                    "degrades_to": pleno,
                },
            )
            if created:
                deg_created += 1
        self.stdout.write(f"  ✓ Versões degradadas: {len(DEGRADED)} — {deg_created} novas")
        chest_phases_marked = 0
        for phase_num, tier in CHEST_PHASES.items():
            phase = phase_map.get(phase_num)
            if not phase:
                continue
            phase.has_chest = True
            phase.chest_tier = tier
            phase.save(update_fields=["has_chest", "chest_tier"])
            chest_phases_marked += 1
        self.stdout.write(f"  ✓ Fases com baú: {chest_phases_marked} marcadas")

        # ── 7e. Recompensa de boss F25 (lendário — entregue via source_phase) ─
        if 25 in phase_map:
            boss_phase = phase_map[25]
            for item_data in BOSS_REWARDS:
                AdventureItem.objects.update_or_create(
                    chapter=chapter, slug=item_data["slug"],
                    defaults={
                        "emoji":            item_data["emoji"],
                        "name":             item_data["name"],
                        "lore":             item_data["lore"],
                        "rarity":           item_data["rarity"],
                        "action":           item_data["action"],
                        "word_id":          item_data["word_id"],
                        "item_tag":         item_data["item_tag"],
                        "source_phase":     boss_phase,
                        "order":            item_data["order"],
                    },
                )
            self.stdout.write(f"  ✓ Recompensa boss F25: {len(BOSS_REWARDS)} itens lendários")

        # ─────────────────────────────────────────────────────────────────────
        sync_item_skills()

        self.stdout.write(self.style.SUCCESS(
            "\n✅ Seed ES A1 T1 completo!\n"
            f"   {len(PHASES)} fases · {len(CHARACTERS)} personagens · {len(PHRASES)} frases\n"
        ))
