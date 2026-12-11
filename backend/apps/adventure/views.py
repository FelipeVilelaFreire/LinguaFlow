from django.db.models import Q
from django.utils import timezone
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from apps.goals.models import Goal
from apps.progress.models import UserAdventureFlag, WordMastery
from apps.progress.models import DailyGoalActivity
from apps.progress.services import record_daily_activity
from apps.learning.serializers import PhraseSerializer

from .chests import sync_phase_chests
from .flags import filter_steps_by_flags, user_adventure_flags
from .grading import MIN_SECTION_PASS_SCORE, count_section_questions, section_result_payload
from .hero import apply_item_heal, apply_section_hp_loss, item_hp_effect
from .models import (
    AdventureCharacter,
    AdventureChapter,
    AdventureItem,
    AdventurePhase,
    AdventurePhaseCompletion,
    AdventureProgress,
    AdventureSectionProgress,
    AdventureSkill,
    PhaseSection,
    UserCharacterMet,
    UserChest,
    UserInventoryItem,
    UserSkillMastery,
)
from .rewards import award_skill_xp
from .serializers import (
    AdventureCharacterSerializer,
    AdventureChapterListSerializer,
    AdventureChapterSerializer,
    AdventureItemSerializer,
    AdventureSkillSerializer,
    PhaseSectionSerializer,
    SectionProgressSerializer,
    UserChestSerializer,
    UserInventoryItemSerializer,
    UserSkillMasterySerializer,
    WordMasterySerializer,
)
from .services import claim_user_chest, complete_adventure_phase, start_user_chest
from .stats import build_hero_stats
from .vocabulary import build_srs_session, get_or_create_vocabulary_word, record_word_answer




# ─── Chapters ─────────────────────────────────────────────────────────────────

class AdventureChapterViewSet(mixins.RetrieveModelMixin, mixins.ListModelMixin, viewsets.GenericViewSet):
    queryset     = AdventureChapter.objects.prefetch_related("phases").select_related("language")
    lookup_field = "slug"

    def get_serializer_class(self):
        return AdventureChapterSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        language = self.request.query_params.get("language")
        if language:
            qs = qs.filter(language__code=language.upper())
        elif self.request.user.is_authenticated:
            goal = Goal.objects.filter(user=self.request.user, is_active=True).select_related("target_language").first()
            if goal:
                qs = qs.filter(language=goal.target_language)
        return qs

    @action(detail=False, methods=["get"], url_path="languages")
    def available_languages(self, request):
        """Returns one entry per language that has at least one adventure chapter."""
        chapters = (
            AdventureChapter.objects
            .filter(language__is_ready=True)
            .select_related("language")
            .order_by("language__code", "order")
        )
        seen = set()
        result = []
        for ch in chapters:
            if ch.language.code not in seen:
                seen.add(ch.language.code)
                result.append({
                    "code":             ch.language.code,
                    "chapter_title":    ch.title,
                    "chapter_subtitle": ch.subtitle,
                })
        return Response(result)

    @action(detail=False, methods=["get"], url_path="hero-stats", permission_classes=[IsAuthenticated])
    def hero_stats(self, request):
        return Response(build_hero_stats(request.user))


# ─── Phases ───────────────────────────────────────────────────────────────────

class AdventurePhaseViewSet(mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    queryset           = AdventurePhase.objects.select_related("chapter__language")
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        from .serializers import AdventurePhaseSerializer
        return AdventurePhaseSerializer

    @action(detail=True, methods=["get"])
    def phrases(self, request, pk=None):
        phase = self.get_object()
        source_code = self._get_source_code(request)
        phrases = phase.get_phrases(source_code)
        if not phrases.exists():
            return Response(
                {"detail": "No phrases found for this phase. Run seed_es first."},
                status=status.HTTP_404_NOT_FOUND,
            )
        return Response(PhraseSerializer(phrases, many=True).data)

    @action(detail=True, methods=["post"])
    def complete(self, request, pk=None):
        phase = self.get_object()
        result = complete_adventure_phase(request.user, phase, request.data)
        return Response({
            "score":             result["score"],
            "phase_grade":       result["phase_grade"],
            "phase_number":      phase.number,
            "is_boss":           phase.is_boss,
            "reward_unlocked":   result["progress"].reward_unlocked,
            "current_phase":     result["progress"].current_phase,
            "chapter_completed": result["progress"].completed_at is not None,
            "earned_item":       result["earned_item"],
            "earned_items":      result["earned_items"],
            "earned_chest":      UserChestSerializer(result["earned_chest"]).data if result["earned_chest"] else None,
            "earned_chests":     UserChestSerializer(result["earned_chests"], many=True).data,
            "hero_xp_awarded":   result["hero_xp_awarded"],
            "hero_reward":       result["hero_reward"],
            "key_words":         phase.key_words,
            "streak":            result["streak"],
        })


    @action(detail=True, methods=["post"], url_path="open-chest")
    def open_chest(self, request, pk=None):
        """
        Abre baú da fase (se has_chest=True). Estilo Clash Royale:
        score da fase decide o tier do baú · tier sorteia a raridade do
        item por drop rate · raridade entrega item elegível que o user
        ainda não tem. Dois usuários terminam com mochilas diferentes.
        """
        phase = self.get_object()
        if not phase.has_chest:
            return Response(
                {"detail": "Esta fase não tem baú."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        completion = AdventurePhaseCompletion.objects.filter(user=request.user, phase=phase).first()
        if not completion:
            return Response({"detail": "Conclua a fase antes de ganhar o bau."}, status=status.HTTP_400_BAD_REQUEST)
        chests = sync_phase_chests(request.user, phase, completion.score)
        chest = chests[0] if chests else None
        return Response({
            "from_chest": True,
            "chest_tier": chest.chest_tier if chest else "",
            "rolled_rarity": None,
            "phase_score": chest.phase_score if chest else completion.score,
            "earned_item": None,
            "stored_chest": UserChestSerializer(chest).data if chest else None,
            "stored_chests": UserChestSerializer(chests, many=True).data,
        })

    @action(detail=True, methods=["get"], url_path="sections")
    def sections(self, request, pk=None):
        phase = self.get_object()
        qs = PhaseSection.objects.filter(phase=phase)
        if not qs.exists():
            return Response(
                {"detail": "No sections found for this phase."},
                status=status.HTTP_404_NOT_FOUND,
            )

        # Filter steps/beats/exercises by user flags. Each step may carry
        # `if_flag` or `if_not_flag` conditionals — server drops what shouldn't
        # render so the renderer stays dumb.
        user_flags = user_adventure_flags(request.user)
        result = []
        for sec in qs:
            content = dict(sec.content or {})
            for key in ("steps", "exercises", "beats"):
                if key in content and isinstance(content[key], list):
                    content[key] = filter_steps_by_flags(content[key], user_flags)
            result.append({"type": sec.section_type, **content})

        return Response(result)

    @action(detail=True, methods=["get", "post"], url_path="section-progress")
    def section_progress(self, request, pk=None):
        phase = self.get_object()

        if request.method == "GET":
            sp = AdventureSectionProgress.objects.filter(user=request.user, phase=phase).first()
            return Response({
                "phase_id":           phase.id,
                "completed_sections": sp.completed_sections if sp else 0,
            })

        requested_count = max(0, min(6, int(request.data.get("completed_sections", 0))))
        mistakes = max(0, int(request.data.get("mistakes", 0) or 0))
        max_consecutive_mistakes = max(0, int(request.data.get("max_consecutive_mistakes", 0) or 0))
        section_number = max(1, int(request.data.get("section_number", requested_count) or requested_count or 1))
        section_type = request.data.get("section_type", "")
        _, _, hero_reward = apply_section_hp_loss(
            request.user,
            phase,
            section_number=section_number,
            section_type=section_type,
            mistakes=mistakes,
            max_consecutive_mistakes=max_consecutive_mistakes,
        )
        current_progress = AdventureSectionProgress.objects.filter(user=request.user, phase=phase).first()
        current_completed = current_progress.completed_sections if current_progress else 0
        section = PhaseSection.objects.filter(phase=phase, section_number=section_number).first()
        section_result = section_result_payload(
            mistakes=mistakes,
            question_count=count_section_questions(section),
            max_consecutive_mistakes=max_consecutive_mistakes,
            exhausted=bool(hero_reward and hero_reward.get("is_exhausted")),
        )
        retry_required = section_result["score"] < MIN_SECTION_PASS_SCORE
        if retry_required:
            completed_sections = max(current_completed, min(requested_count, section_number - 1))
        else:
            completed_sections = max(current_completed, requested_count)
        sp, _ = AdventureSectionProgress.objects.update_or_create(
            user=request.user, phase=phase,
            defaults={"completed_sections": completed_sections},
        )
        activity = record_daily_activity(
            request.user,
            source=DailyGoalActivity.SOURCE_ADVENTURE_SECTION,
            source_key=f"phase:{phase.id}:section:{section_number}",
            title=f"Fase {phase.number} - Secao {section_number}",
            create_history=True,
        )
        data = SectionProgressSerializer(sp).data
        data["hero_reward"] = hero_reward
        data["streak"] = activity["streak"]
        section_result["retry_required"] = retry_required
        section_result["minimum_score"] = MIN_SECTION_PASS_SCORE
        data["section_result"] = section_result
        return Response(data)

    def _get_source_code(self, request):
        if request.user.is_authenticated:
            goal = Goal.objects.filter(user=request.user, is_active=True).select_related("source_language").first()
            if goal:
                return goal.source_language.code
        return request.query_params.get("source", "PT")


# ─── Characters ───────────────────────────────────────────────────────────────

class AdventureCharacterViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    queryset           = AdventureCharacter.objects.select_related("chapter", "first_phase")
    serializer_class   = AdventureCharacterSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = super().get_queryset()
        chapter_slug = self.request.query_params.get("chapter")
        if chapter_slug:
            qs = qs.filter(chapter__slug=chapter_slug)
        return qs

    @action(detail=True, methods=["post"])
    def meet(self, request, pk=None):
        character = self.get_object()
        _, created = UserCharacterMet.objects.get_or_create(user=request.user, character=character)
        return Response({"character_id": character.id, "created": created})

    @action(detail=False, methods=["post"], url_path="meet-by-name")
    def meet_by_name(self, request):
        """
        Marks a character as met using their display name + the user's active
        target language. Used by the chat renderer which only knows the NPC's
        display name (e.g. "Don Miguel"), not the database id.
        """
        name = (request.data.get("name") or "").strip()
        if not name:
            return Response({"detail": "name is required."}, status=status.HTTP_400_BAD_REQUEST)

        goal = Goal.objects.filter(user=request.user, is_active=True).select_related("target_language").first()
        if not goal:
            return Response({"detail": "No active goal."}, status=status.HTTP_404_NOT_FOUND)

        characters = AdventureCharacter.objects.filter(chapter__language=goal.target_language)
        character = (
            characters.filter(name__iexact=name).order_by("order").first()
            or characters.filter(name__istartswith=f"{name} ").order_by("order").first()
            or characters.filter(name__icontains=name).order_by("order").first()
        )
        if not character:
            return Response({"detail": f"Character '{name}' not found for active language."},
                            status=status.HTTP_404_NOT_FOUND)

        _, created = UserCharacterMet.objects.get_or_create(user=request.user, character=character)
        return Response({
            "character_id": character.id,
            "slug":         character.slug,
            "name":         character.name,
            "created":      created,
        })


# ─── Vocabulary ───────────────────────────────────────────────────────────────

class VocabularyViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    serializer_class   = WordMasterySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = WordMastery.objects.select_related("vocabulary_word").filter(user=self.request.user)
        lang = self.request.query_params.get("lang")
        if lang:
            qs = qs.filter(vocabulary_word__lang_code=lang.lower())
        return qs

    @action(detail=False, methods=["get"], url_path="study-session")
    def study_session(self, request):
        """SRS session: returns up to 20 words due for review, as exercises."""
        goal = Goal.objects.filter(
            user=request.user, is_active=True
        ).select_related("target_language").first()
        if not goal:
            return Response({"total": 0, "due_count": 0, "exercises": []})

        return Response(build_srs_session(request.user, goal.target_language.code.lower()))

    @action(detail=False, methods=["post"])
    def record(self, request):
        """
        Records a single answer for a word. Creates the WordMastery on first
        sight (using target/native/lang_code from payload), then updates streak
        and tier via WordMastery.record_answer().
        """
        result = record_word_answer(request.user, request.data)
        if result.get("error"):
            return Response({"detail": result["error"]}, status=status.HTTP_400_BAD_REQUEST)
        return Response(result)


# ─── DEV tools ────────────────────────────────────────────────────────────────

class AdventureDevViewSet(viewsets.GenericViewSet):
    """Dev-only helpers. Not gated by env flag in MVP — guard in production."""
    permission_classes = [IsAuthenticated]

    def voice_sample(self, request):
        """
        Generates/returns a cached Piper sample for one character.
        Used only by the frontend dev voice lab.
        """
        return Response({"detail": "Adventure voice generation is disabled."}, status=status.HTTP_410_GONE)
        npc = (request.data.get("npc") or "").strip()
        language_code = (request.data.get("lang") or "ES").upper()
        text = (request.data.get("text") or "").strip()
        model_override = (request.data.get("model_path") or "").strip()
        length_scale = request.data.get("length_scale")
        try:
            length_scale = float(length_scale) if length_scale else None
        except (TypeError, ValueError):
            length_scale = None
        if not npc:
            return Response({"detail": "npc is required."}, status=status.HTTP_400_BAD_REQUEST)
        if not text:
            text = (
                "¡Buenos días! Soy una voz de prueba para la aventura. "
                "Escucha mi ritmo, mi emoción y si parezco natural en una frase larga."
            )

        voice = character_voice_for(npc, language_code)
        model_path, model_source = piper_model_for(
            npc,
            language_code=language_code,
            override=model_override or None,
        )
        if not model_path:
            return Response(
                {"detail": f"Missing Piper model for {npc}: {model_source}"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        identity = audio_identity(
            language_code=language_code,
            npc=npc,
            text=text,
            pace="normal",
            speech_rate=None,
            voice={
                "dev_sample": True,
                "voice_key": voice.key if voice else "default",
                "model": model_path,
                "length_scale": length_scale,
            },
        )
        output_path = audio_file_path(identity)
        if not output_path.exists():
            synthesize_with_piper(
                text=text,
                output_path=output_path,
                model_path=model_path,
                piper_exe=settings.ADVENTURE_TTS_PIPER_EXE,
                length_scale=length_scale,
            )

        return Response({
            "npc": npc,
            "text": text,
            "audio_url": audio_url_for(identity, request=request),
        })

    def voice_options(self, request):
        """Returns local Piper models that can be tested in the dev voice lab."""
        return Response({"models": []})
        roots = {
            Path(settings.ADVENTURE_TTS_PIPER_DEFAULT_MODEL).parent
            if settings.ADVENTURE_TTS_PIPER_DEFAULT_MODEL else None,
            Path(settings.BASE_DIR) / "models" / "piper",
        }
        models = []
        seen = set()
        for root in [p for p in roots if p]:
            if not root.exists():
                continue
            for model in sorted(root.glob("*.onnx")):
                if model.name in seen:
                    continue
                seen.add(model.name)
                models.append({
                    "id": model.stem,
                    "name": model.stem.replace("es_ES-", "").replace("_", " "),
                    "path": str(model),
                })
        rejected = {"es_ES-mls_10246-low", "es_ES-mls_9972-low"}
        models = [model for model in models if model["id"] not in rejected]
        variants = []
        for model in models:
            variants.append({**model, "variant_id": f"{model['id']}:normal", "label": model["name"], "length_scale": None})
            variants.append({**model, "variant_id": f"{model['id']}:slow", "label": f"{model['name']} · slow", "length_scale": 1.22})
        return Response({"models": variants})

    @action(detail=False, methods=["post"], url_path="jump-to-phase")
    def jump_to_phase(self, request):
        """
        Puts the user at "Phase X, Section Y" — meaning sections 1..Y-1 of
        phase X are completed (and so are all phases 1..X-1). Wipes the rest
        and pre-unlocks the corresponding characters, items, and word mastery
        (Bronze tier) for every word_id seen in those completed sections.
        """
        chapter_slug   = request.data.get("chapter_slug")
        phase_number   = int(request.data.get("phase_number",   1) or 1)
        section_number = int(request.data.get("section_number", 1) or 1)
        section_number = max(1, min(6, section_number))

        if not chapter_slug:
            return Response({"detail": "chapter_slug is required."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            chapter = AdventureChapter.objects.select_related("language").get(slug=chapter_slug)
        except AdventureChapter.DoesNotExist:
            return Response({"detail": "Chapter not found."}, status=status.HTTP_404_NOT_FOUND)

        user      = request.user
        lang_code = chapter.language.code.lower()

        # 1. Wipe progress in this chapter
        AdventurePhaseCompletion.objects.filter(user=user, phase__chapter=chapter).delete()
        AdventureSectionProgress.objects.filter(user=user, phase__chapter=chapter).delete()
        UserCharacterMet.objects.filter(user=user, character__chapter=chapter).delete()
        UserInventoryItem.objects.filter(user=user, item__chapter=chapter).delete()
        WordMastery.objects.filter(user=user, vocabulary_word__lang_code=lang_code).delete()

        # Clear flags scoped to this chapter (phase_*_X / chapter_<slug>_*)
        phase_ids = list(chapter.phases.values_list("id", flat=True))
        flag_filter = Q(flag_key__startswith=f"chapter_{chapter.slug}_")
        for pid in phase_ids:
            flag_filter |= Q(flag_key__startswith=f"phase_{pid}_")
        UserAdventureFlag.objects.filter(user=user).filter(flag_filter).delete()

        # 2. Mark phases 1..N-1 fully completed
        completed_phases = list(chapter.phases.filter(number__lt=phase_number))
        AdventurePhaseCompletion.objects.bulk_create([
            AdventurePhaseCompletion(user=user, phase=ph, score=100)
            for ph in completed_phases
        ])

        # 3. Set in-progress section count for phase N (Y-1 sections done)
        target_phase = chapter.phases.filter(number=phase_number).first()
        if target_phase and section_number > 1:
            AdventureSectionProgress.objects.create(
                user=user, phase=target_phase, completed_sections=section_number - 1,
            )

        # 4. AdventureProgress.current_phase = N
        progress, _ = AdventureProgress.objects.get_or_create(user=user, chapter=chapter)
        progress.current_phase   = phase_number
        progress.reward_unlocked = False
        progress.completed_at    = None
        progress.save(update_fields=["current_phase", "reward_unlocked", "completed_at"])

        # 5. Characters — introduced before phase N, plus those of phase N
        #    if the player has already started section 2+ of phase N.
        char_filter = {"chapter": chapter}
        if section_number > 1:
            char_filter["first_phase__number__lte"] = phase_number
        else:
            char_filter["first_phase__number__lt"]  = phase_number
        met_chars = list(AdventureCharacter.objects.filter(**char_filter))
        UserCharacterMet.objects.bulk_create([
            UserCharacterMet(user=user, character=ch) for ch in met_chars
        ])

        # 6. Items from boss phases already passed
        boss_items = list(AdventureItem.objects.filter(
            chapter=chapter,
            source_phase__number__lt=phase_number,
            source_phase__phase_type=AdventurePhase.PHASE_TYPE_BOSS,
        ))
        UserInventoryItem.objects.bulk_create([
            UserInventoryItem(user=user, item=it) for it in boss_items
        ])

        # 7. Word mastery — scan PhaseSection.content of completed sections:
        #    all sections of phases 1..N-1 + sections 1..Y-1 of phase N.
        completed_sections_q = Q(phase__chapter=chapter, phase__number__lt=phase_number)
        if section_number > 1:
            completed_sections_q |= Q(
                phase__chapter=chapter,
                phase__number=phase_number,
                section_number__lt=section_number,
            )
        sections = PhaseSection.objects.filter(completed_sections_q)

        seen: dict[str, dict] = {}
        for sec in sections:
            content = sec.content or {}
            all_steps = list(content.get("steps", [])) + list(content.get("exercises", []))
            for step in all_steps:
                wid = step.get("word_id")
                if wid and wid not in seen:
                    seen[wid] = {"target": step.get("target", ""), "native": step.get("native", "")}
                if step.get("kind") == "vocab_list":
                    for item in step.get("items", []):
                        target = (item.get("target") or "").strip()
                        if not target:
                            continue
                        derived_wid = f"{lang_code}_" + target.lower().replace(" ", "_").replace("?", "").replace("¿", "").replace("¡", "").replace("!", "")
                        if derived_wid not in seen:
                            seen[derived_wid] = {"target": target, "native": item.get("native", "")}

        masteries = []
        for wid, meta in seen.items():
            word, _ = get_or_create_vocabulary_word(
                wid,
                target=meta["target"],
                native=meta["native"],
                lang_code=lang_code,
            )
            masteries.append(
                WordMastery(user=user, vocabulary_word=word, tier=WordMastery.TIER_BRONZE)
            )
        WordMastery.objects.bulk_create(masteries)

        return Response({
            "chapter":          chapter.slug,
            "current_phase":    phase_number,
            "current_section":  section_number,
            "completed_phases": len(completed_phases),
            "met_characters":   len(met_chars),
            "words_unlocked":   len(seen),
            "items_unlocked":   len(boss_items),
        })


# ─── Item catalog ─────────────────────────────────────────────────────────────

class AdventureItemViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    """Public catalog of all items for a chapter (?chapter=slug). No auth required for listing."""
    serializer_class   = AdventureItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = AdventureItem.objects.select_related("chapter", "skill")
        chapter_slug = self.request.query_params.get("chapter")
        if chapter_slug:
            qs = qs.filter(chapter__slug=chapter_slug)
        return qs.order_by("order")


# ─── Inventory ────────────────────────────────────────────────────────────────

class AdventureSkillViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    serializer_class = AdventureSkillSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = AdventureSkill.objects.select_related("chapter")
        chapter_slug = self.request.query_params.get("chapter")
        if chapter_slug:
            qs = qs.filter(chapter__slug=chapter_slug)
        return qs.order_by("chapter__order", "order")

    @action(detail=False, methods=["get"], url_path="mastery")
    def mastery(self, request):
        goal = Goal.objects.filter(user=request.user, is_active=True).first()
        qs = UserSkillMastery.objects.filter(user=request.user)
        if goal:
            qs = qs.filter(skill__chapter__language=goal.target_language)
        qs = qs.select_related("skill", "skill__chapter")
        return Response(UserSkillMasterySerializer(qs, many=True).data)


class UserChestViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    serializer_class = UserChestSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        goal = Goal.objects.filter(user=self.request.user, is_active=True).first()
        qs = UserChest.objects.filter(user=self.request.user)
        if goal:
            qs = qs.filter(chapter__language=goal.target_language)
        return (
            qs.select_related("phase", "chapter", "earned_item", "earned_item__skill")
        )

    @action(detail=True, methods=["post"], url_path="start")
    def start(self, request, pk=None):
        chest = start_user_chest(request.user, self.get_object())
        return Response(UserChestSerializer(chest).data)

    @action(detail=True, methods=["post"], url_path="claim")
    def claim(self, request, pk=None):
        chest = claim_user_chest(request.user, self.get_object())
        return Response(UserChestSerializer(chest).data)


class UserInventoryViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    serializer_class   = UserInventoryItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        goal = Goal.objects.filter(user=self.request.user, is_active=True).first()
        qs = UserInventoryItem.objects.filter(user=self.request.user)
        if goal:
            qs = qs.filter(item__chapter__language=goal.target_language)
        return qs.select_related("item", "item__skill")

    def list(self, request, *args, **kwargs):
        qs = self.get_queryset().filter(is_used=False, quantity__gt=0)
        serializer = self.get_serializer(qs, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=["post"])
    def use(self, request, pk=None):
        inv = self.get_object()
        if inv.is_used or inv.quantity <= 0:
            return Response({"detail": "Item already used."}, status=status.HTTP_400_BAD_REQUEST)
        _, _, hero_reward = apply_item_heal(request.user, inv)
        if item_hp_effect(inv.item) > 0 and not hero_reward:
            return Response({"detail": "Hero HP is already full."}, status=status.HTTP_400_BAD_REQUEST)
        inv.quantity = max(0, inv.quantity - 1)
        inv.used_count += 1
        inv.is_used = inv.quantity <= 0
        inv.used_at = timezone.now()
        inv.save(update_fields=["quantity", "used_count", "is_used", "used_at"])
        award_skill_xp(request.user, inv.item, used=True, bonus=12)
        return Response({
            "inventory_item": UserInventoryItemSerializer(inv).data,
            "hero_reward": hero_reward,
        })

    @action(detail=False, methods=["get"], url_path="locked")
    def locked(self, request):
        """
        Itens "vistos mas ainda não conquistados" — a palavra ligada ao item
        já apareceu pro usuário (existe WordMastery) mas ele não tem o item.
        A Mochila mostra estes em cinza com cadeado: 'acerte X para desbloquear'.

        Query opcional: ?chapter=es-a1-t1
        """
        chapter_slug = request.query_params.get("chapter")
        goal = Goal.objects.filter(user=request.user, is_active=True).first()
        if not goal:
            return Response({"locked": []})

        lang_code = goal.target_language.code.lower()

        seen_word_ids = set(
            WordMastery.objects.filter(user=request.user, vocabulary_word__lang_code=lang_code)
            .values_list("vocabulary_word__word_id", flat=True)
        )
        owned_item_ids = set(
            UserInventoryItem.objects.filter(user=request.user, item__chapter__language=goal.target_language)
            .values_list("item_id", flat=True)
        )

        qs = AdventureItem.objects.filter(word_id__in=seen_word_ids, is_degraded=False)
        if chapter_slug:
            qs = qs.filter(chapter__slug=chapter_slug)
        qs = qs.exclude(id__in=owned_item_ids).order_by("rarity", "order")

        return Response({
            "locked": [
                {
                    **AdventureItemSerializer(it).data,
                    "unlock_hint_word_id": it.word_id,
                }
                for it in qs
            ],
        })

    @action(detail=False, methods=["get"], url_path="by-tag")
    def by_tag(self, request):
        """
        Lista itens da mochila do usuário com uma tag específica.
        Usado pelo frontend ANTES de renderizar item_moment, pra saber se
        o player tem algo daquela categoria. Prioridade: item pleno > degradado.

        Query: ?tag=comida
        """
        tag = request.query_params.get("tag", "").strip()
        if not tag:
            return Response({"items": []})

        qs = UserInventoryItem.objects.filter(
            user=request.user, is_used=False, quantity__gt=0, item__item_tag=tag,
        ).select_related("item").order_by("item__is_degraded", "item__order")

        return Response({
            "tag":   tag,
            "items": UserInventoryItemSerializer(qs, many=True).data,
        })

    @action(detail=False, methods=["post"], url_path="use-by-tag")
    def use_by_tag(self, request):
        """
        Resolve um item_moment consumindo o primeiro item da mochila com
        a tag pedida. Prioriza item pleno sobre degradado. Marca como usado.

        Body: {"tag": "comida"}
        """
        tag = request.data.get("tag", "").strip()
        if not tag:
            return Response({"detail": "tag required"}, status=status.HTTP_400_BAD_REQUEST)

        inv = (
            UserInventoryItem.objects
            .filter(user=request.user, is_used=False, quantity__gt=0, item__item_tag=tag)
            .select_related("item")
            .order_by("item__is_degraded", "item__order")
            .first()
        )
        if not inv:
            return Response(
                {"detail": f"Nenhum item com tag '{tag}' na mochila."},
                status=status.HTTP_404_NOT_FOUND,
            )

        # Apenas items consumíveis somem da mochila ao usar.
        is_consumable = inv.item.action in (AdventureItem.ACTION_USAR, AdventureItem.ACTION_ENTREGAR)
        hero_reward = None
        if is_consumable:
            _, _, hero_reward = apply_item_heal(request.user, inv)
            inv.quantity = max(0, inv.quantity - 1)
            inv.used_count += 1
            inv.is_used = inv.quantity <= 0
            inv.used_at = timezone.now()
            inv.save(update_fields=["quantity", "used_count", "is_used", "used_at"])
            award_skill_xp(request.user, inv.item, used=True, bonus=12)

        return Response({
            "used_item":    AdventureItemSerializer(inv.item).data,
            "is_degraded":  inv.item.is_degraded,
            "consumed":     is_consumable,
            "hero_reward":  hero_reward,
        })
