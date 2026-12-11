import { Feather } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { STRINGS, adventureService, contentService } from "@linguaflow/shared-core";
import type { ApiAdventureChapter, Phrase, Scenario, StudyLesson, StudyModule, StudySessionData } from "@linguaflow/shared-core";
import { useFavoritePhraseAction, useStudySessionRunner } from "@linguaflow/shared-core/hooks/study";
import { AdventureTransitionButton } from "@/src/components/features/adventure";
import { styles } from "./StudyScreen.styles";

type StudyTab = "guided" | "scenarios";
type LessonStatus = "completed" | "current" | "locked" | "open";

export function StudyScreen() {
  const [session, setSession] = useState<StudySessionData | null>(null);
  const [chapters, setChapters] = useState<ApiAdventureChapter[]>([]);
  const [modules, setModules] = useState<StudyModule[]>([]);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [phrases, setPhrases] = useState<Phrase[]>([]);
  const [scenarioPhrases, setScenarioPhrases] = useState<Phrase[]>([]);
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [tab, setTab] = useState<StudyTab>("guided");
  const [loading, setLoading] = useState(true);
  const [phrasesLoading, setPhrasesLoading] = useState(false);
  const [scenarioPhrasesLoading, setScenarioPhrasesLoading] = useState(false);
  const [error, setError] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [lessonOpen, setLessonOpen] = useState(false);

  useEffect(() => {
    Promise.all([
      adventureService.getStudySession(),
      adventureService.listChapters(),
      contentService.listStudyModules(),
      contentService.listScenarios(),
    ])
      .then(([nextSession, nextChapters, nextModules, nextScenarios]) => {
        setSession(nextSession);
        setChapters(nextChapters);
        setModules(nextModules);
        setScenarios(nextScenarios);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const nextPhase = useMemo(() => {
    for (const chapter of chapters) {
      const phase = chapter.phases.find((item) => !item.is_completed);
      if (phase) return { chapter, phase };
    }
    return null;
  }, [chapters]);

  const currentLesson = useMemo(() => {
    const phaseNumber = nextPhase?.phase.number ?? null;
    for (const module of modules) {
      const lesson = phaseNumber ? module.lessons.find((item) => item.adventure_phase === phaseNumber) : module.lessons[0];
      if (lesson) return { module, lesson };
    }
    return null;
  }, [modules, nextPhase]);

  useEffect(() => {
    if (!currentLesson?.lesson.slug) {
      setPhrases([]);
      return;
    }
    setPhrasesLoading(true);
    contentService.listPhrases(currentLesson.lesson.slug)
      .then(setPhrases)
      .catch(() => setPhrases([]))
      .finally(() => setPhrasesLoading(false));
  }, [currentLesson?.lesson.slug]);

  useEffect(() => {
    setScenarioPhrasesLoading(true);
    contentService.listPhrases(selectedScenario ?? undefined)
      .then(setScenarioPhrases)
      .catch(() => setScenarioPhrases([]))
      .finally(() => setScenarioPhrasesLoading(false));
  }, [selectedScenario]);

  if (loading) return <State message={STRINGS.states.loadingStudy} />;
  if (error) return <State message={STRINGS.states.studyLoadError} />;
  if (reviewOpen && session) return <StudyReview exercises={session.exercises} onClose={() => setReviewOpen(false)} />;
  if (lessonOpen && currentLesson && phrases.length > 0) return <PhraseLessonRunner lesson={currentLesson.lesson} phrases={phrases} onClose={() => setLessonOpen(false)} />;

  const dueCount = session?.due_count ?? 0;
  const canStudy = !phrasesLoading && phrases.length >= 2;
  const lessonStatusByPhase = new Map<number, LessonStatus>();
  for (const chapter of chapters) {
    const current = chapter.progress?.current_phase ?? 1;
    for (const phase of chapter.phases) {
      lessonStatusByPhase.set(phase.number, phase.is_completed ? "completed" : phase.number === current ? "current" : "locked");
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>{STRINGS.study.title}</Text>
          <Text style={styles.title}>{STRINGS.study.headline}</Text>
        </View>
        <Text style={styles.reviewPill}>{STRINGS.study.pendingReviews(dueCount)}</Text>
      </View>

      <View style={styles.tabs}>
        <Pressable style={tab === "guided" ? styles.activeTab : styles.tab} onPress={() => setTab("guided")}>
          <Text style={tab === "guided" ? styles.activeTabText : styles.tabText}>{STRINGS.today.tabSession}</Text>
        </Pressable>
        <Pressable style={tab === "scenarios" ? styles.activeTab : styles.tab} onPress={() => setTab("scenarios")}>
          <Text style={tab === "scenarios" ? styles.activeTabText : styles.tabText}>{STRINGS.today.tabModules}</Text>
        </Pressable>
      </View>

      {tab === "guided" ? (
        <>
          <View style={styles.hero}>
            <View style={styles.iconBubble}><Feather name="map" size={22} color="#ffffff" /></View>
            <Text style={styles.cardLabel}>{STRINGS.study.nextPhase}</Text>
            <Text style={styles.cardTitle}>{nextPhase?.phase.title ?? STRINGS.study.startAdventureTitle}</Text>
            <Text style={styles.cardDetail}>
              {nextPhase ? `${nextPhase.chapter.title} - ${STRINGS.adventure.phaseLabel(nextPhase.phase.number)}` : STRINGS.study.adventureMap}
            </Text>
            <Text style={styles.description}>{STRINGS.study.continueAdventureHint}</Text>
            <View style={styles.heroActions}>
              <AdventureTransitionButton href="/adventure/map" style={styles.action}>
                <Text style={styles.actionText}>{STRINGS.study.continueAdventureBtn}</Text>
              </AdventureTransitionButton>
              <Pressable style={[styles.secondaryAction, !canStudy ? styles.disabled : null]} disabled={!canStudy} onPress={() => setLessonOpen(true)}>
                <Text style={styles.secondaryActionText}>{STRINGS.study.studyNowBtn}</Text>
              </Pressable>
            </View>
          </View>

          {currentLesson ? (
            <CurrentLessonCard currentLesson={currentLesson} phrases={phrases} phrasesLoading={phrasesLoading} onStart={() => setLessonOpen(true)} />
          ) : null}

          <AdvancedStudyTrail
            modules={modules}
            currentLessonSlug={currentLesson?.lesson.slug ?? null}
            lessonStatusByPhase={lessonStatusByPhase}
            onStartLesson={(lesson) => {
              if (lesson.slug === currentLesson?.lesson.slug && canStudy) setLessonOpen(true);
            }}
          />
          <ReviewCard dueCount={dueCount} disabled={!session?.exercises.length} onReview={() => setReviewOpen(true)} />
        </>
      ) : (
        <ScenariosPanel
          loading={scenarioPhrasesLoading}
          phrases={scenarioPhrases}
          scenarios={scenarios}
          selectedScenario={selectedScenario}
          onSelectScenario={(slug) => setSelectedScenario(selectedScenario === slug ? null : slug)}
        />
      )}
    </ScrollView>
  );
}

function CurrentLessonCard({ currentLesson, phrases, phrasesLoading, onStart }: { currentLesson: { module: StudyModule; lesson: StudyLesson }; phrases: Phrase[]; phrasesLoading: boolean; onStart: () => void }) {
  const phraseCount = phrases.length || currentLesson.lesson.phrase_count;
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderText}>
          <Text style={styles.cardLabel}>{STRINGS.study.currentLesson}</Text>
          <Text style={styles.cardTitle}>{currentLesson.lesson.title || STRINGS.study.lessonFallback}</Text>
          <Text style={styles.cardDetail}>{currentLesson.module.title}</Text>
        </View>
        <Text style={styles.countPill}>{STRINGS.study.phrasesCount(phraseCount)}</Text>
      </View>
      {phrases.slice(0, 5).map((phrase) => (
        <View style={styles.phraseRow} key={phrase.id}>
          <Text style={styles.phraseTarget}>{phrase.target_text}</Text>
          <Text style={styles.phraseSource}>{phrase.source_text}</Text>
        </View>
      ))}
      {phrases.length > 5 ? <Text style={styles.morePhrases}>{STRINGS.study.morePhrases(phrases.length - 5)}</Text> : null}
      {!phrasesLoading && phrases.length === 0 ? <Text style={styles.emptyDetail}>{STRINGS.study.noWordsDetail}</Text> : null}
      <Pressable style={[styles.actionButton, phrasesLoading || phrases.length === 0 ? styles.disabled : null]} disabled={phrasesLoading || phrases.length === 0} onPress={onStart}>
        <Text style={styles.actionText}>{STRINGS.study.studyPhrasesBtn(phraseCount)}</Text>
      </Pressable>
    </View>
  );
}

function ReviewCard({ dueCount, disabled, onReview }: { dueCount: number; disabled: boolean; onReview: () => void }) {
  return (
    <View style={styles.reviewCard}>
      <View style={styles.reviewIcon}><Feather name="rotate-ccw" size={18} color="#14b8a6" /></View>
      <View style={styles.cardHeaderText}>
        <Text style={styles.cardLabel}>{STRINGS.study.reviewNowTitle}</Text>
        <Text style={styles.cardTitle}>{STRINGS.study.reviewNowWords(dueCount)}</Text>
        <Text style={styles.cardDetail}>{STRINGS.study.reviewNowSubtitle}</Text>
      </View>
      <Pressable style={[styles.actionButton, disabled ? styles.disabled : null]} disabled={disabled} onPress={onReview}>
        <Text style={styles.actionText}>{STRINGS.study.reviewBtn}</Text>
      </Pressable>
    </View>
  );
}

function AdvancedStudyTrail({ modules, currentLessonSlug, lessonStatusByPhase, onStartLesson }: { modules: StudyModule[]; currentLessonSlug: string | null; lessonStatusByPhase: Map<number, LessonStatus>; onStartLesson: (lesson: StudyLesson) => void }) {
  const enrichedModules = modules.map((module) => ({
    ...module,
    lessons: module.lessons.map((lesson) => ({
      lesson,
      status: getStudyLessonStatus(lesson, currentLessonSlug, lessonStatusByPhase),
    })),
  }));
  const lessons = enrichedModules.flatMap((module) => module.lessons);
  const completed = lessons.filter((item) => item.status === "completed").length;
  const progress = Math.round((completed / Math.max(lessons.length, 1)) * 100);
  if (lessons.length === 0) return null;

  return (
    <View style={styles.trail}>
      <View style={styles.trailHeader}>
        <View style={styles.cardHeaderText}>
          <Text style={styles.cardLabel}>{STRINGS.study.pathEyebrow}</Text>
          <Text style={styles.cardTitle}>{STRINGS.study.pathTitle}</Text>
          <Text style={styles.cardDetail}>{STRINGS.study.pathDetail}</Text>
        </View>
        <Text style={styles.progressPill}>{progress}%</Text>
      </View>
      <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${progress}%` }]} /></View>
      {enrichedModules.map((module) => {
        const moduleDone = module.lessons.filter((item) => item.status === "completed").length;
        return (
          <View style={styles.moduleCard} key={module.id}>
            <View style={styles.moduleHeader}>
              <View style={styles.cardHeaderText}>
                <Text style={styles.moduleLabel}>{STRINGS.study.moduleLabel(module.order)}</Text>
                <Text style={styles.moduleTitle}>{module.title}</Text>
              </View>
              <Text style={styles.countPill}>{moduleDone}/{module.lessons.length}</Text>
            </View>
            {module.lessons.map(({ lesson, status }, index) => (
              <AdvancedLessonRow index={index + 1} key={lesson.id} lesson={lesson} status={status} onStart={() => onStartLesson(lesson)} />
            ))}
          </View>
        );
      })}
    </View>
  );
}

function AdvancedLessonRow({ lesson, status, index, onStart }: { lesson: StudyLesson; status: LessonStatus; index: number; onStart: () => void }) {
  const current = status === "current";
  const locked = status === "locked" || status === "open";
  return (
    <View style={[styles.lessonRow, current ? styles.currentLesson : null, status === "locked" ? styles.lockedLesson : null]}>
      <Text style={styles.lessonIcon}>{status === "completed" ? "OK" : current ? ">" : locked ? "-" : String(index)}</Text>
      <View style={styles.cardHeaderText}>
        <View style={styles.lessonTitleLine}>
          <Text style={styles.lessonTitle}>{lesson.title}</Text>
          {lesson.adventure_phase ? <Text style={styles.phasePill}>{STRINGS.study.lessonPhaseRef(lesson.adventure_phase)}</Text> : null}
        </View>
        <Text style={styles.cardDetail}>{lesson.description || STRINGS.study.studyLessonFallback}</Text>
        <View style={styles.stepGrid}>
          {STUDY_STEP_PREVIEW.map((step, stepIndex) => {
            const done = status === "completed" || (current && stepIndex === 0);
            return <Text style={done ? styles.activeStep : styles.step} key={step}>{step}</Text>;
          })}
        </View>
        {current ? (
          <Pressable style={styles.inlineStudyButton} onPress={onStart}>
            <Text style={styles.actionText}>{STRINGS.study.studyNowBtn}</Text>
          </Pressable>
        ) : locked ? (
          <Text style={styles.lockedHint}>{STRINGS.study.studyLockedHint}</Text>
        ) : null}
      </View>
    </View>
  );
}

function ScenariosPanel({ loading, phrases, scenarios, selectedScenario, onSelectScenario }: { loading: boolean; phrases: Phrase[]; scenarios: Scenario[]; selectedScenario: string | null; onSelectScenario: (slug: string) => void }) {
  const { favoritePhrase, pendingPhraseId } = useFavoritePhraseAction();

  return (
    <View style={styles.scenarios}>
      <View style={styles.scenarioGrid}>
        {scenarios.map((scenario) => {
          const selected = selectedScenario === scenario.slug;
          return (
            <Pressable style={selected ? styles.selectedScenario : styles.scenarioCard} key={scenario.slug} onPress={() => onSelectScenario(scenario.slug)}>
              <Text style={selected ? styles.selectedScenarioTitle : styles.scenarioTitle}>{scenario.title}</Text>
              <Text style={selected ? styles.selectedScenarioDescription : styles.scenarioDescription}>{scenario.description}</Text>
              <Text style={selected ? styles.selectedScenarioCount : styles.scenarioCount}>{STRINGS.scenarios.phrasesCount(scenario.phrase_count)}</Text>
            </Pressable>
          );
        })}
      </View>
      {!selectedScenario ? <Text style={styles.selectPrompt}>{STRINGS.scenarios.selectPrompt}</Text> : null}
      {selectedScenario ? (
        <View style={styles.scenarioPhraseList}>
          {loading ? <Text style={styles.emptyDetail}>{STRINGS.states.loadingStudy}</Text> : null}
          {!loading && phrases.map((phrase) => (
            <View style={styles.scenarioPhraseCard} key={phrase.id}>
              <View style={styles.cardHeaderText}>
                <Text style={styles.phraseTarget}>{phrase.target_text}</Text>
                <Text style={styles.phraseSource}>{phrase.source_text}</Text>
              </View>
              <Pressable disabled={pendingPhraseId === phrase.id} style={styles.favoriteButton} onPress={() => favoritePhrase(phrase.id)}>
                <Text style={styles.favoriteText}>+</Text>
              </Pressable>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function PhraseLessonRunner({ lesson, phrases, onClose }: { lesson: StudyLesson; phrases: Phrase[]; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const phrase = phrases[index];
  const last = index + 1 >= phrases.length;

  function advance() {
    if (!revealed) {
      setRevealed(true);
      return;
    }
    if (last) {
      onClose();
      return;
    }
    setIndex((item) => item + 1);
    setRevealed(false);
  }

  return (
    <View style={styles.reviewPage}>
      <Text style={styles.eyebrow}>{STRINGS.study.lessonSessionTitle}</Text>
      <Text style={styles.title}>{lesson.title || STRINGS.study.lessonFallback}</Text>
      <Text style={styles.subtitle}>{STRINGS.study.phraseProgress(index + 1, phrases.length)}</Text>
      <View style={styles.lessonRunnerCard}>
        <Text style={styles.cardLabel}>{STRINGS.study.sourcePhrase}</Text>
        <Text style={styles.runnerPhrase}>{phrase.source_text}</Text>
        {revealed ? (
          <>
            <Text style={styles.cardLabel}>{STRINGS.study.targetPhrase}</Text>
            <Text style={styles.runnerTarget}>{phrase.target_text}</Text>
          </>
        ) : null}
      </View>
      <Pressable style={styles.actionButton} onPress={advance}>
        <Text style={styles.actionText}>{!revealed ? STRINGS.study.showTranslation : last ? STRINGS.study.finishLesson : STRINGS.study.nextPhrase}</Text>
      </Pressable>
      <Pressable style={styles.secondaryButton} onPress={onClose}><Text style={styles.secondaryText}>{STRINGS.study.exit}</Text></Pressable>
    </View>
  );
}

function StudyReview({ exercises, onClose }: { exercises: StudySessionData["exercises"]; onClose: () => void }) {
  const [answer, setAnswer] = useState("");
  const runner = useStudySessionRunner({ exercises, onComplete: onClose });

  if (runner.done) {
    return (
      <View style={styles.reviewPage}>
        <Text style={styles.title}>{STRINGS.study.sessionComplete}</Text>
        <Text style={styles.subtitle}>{STRINGS.study.sessionScore(runner.correctCount, runner.mistakes)}</Text>
        <Pressable style={styles.actionButton} onPress={runner.finish}><Text style={styles.actionText}>{STRINGS.actions.back}</Text></Pressable>
      </View>
    );
  }

  if (!runner.current) return <State message={STRINGS.states.emptyReview} />;

  return (
    <View style={styles.reviewPage}>
      <Text style={styles.subtitle}>{runner.index + 1}/{runner.total}</Text>
      <Text style={styles.title}>{runner.current.kind === "multiple_choice" ? runner.current.question : runner.current.prompt}</Text>
      <Text style={styles.subtitle}>{runner.current.native}</Text>
      {runner.current.kind === "multiple_choice" && runner.current.options ? (
        <View style={styles.reviewOptions}>
          {runner.current.options.map((option) => (
            <Pressable style={styles.optionButton} key={option.id} onPress={() => runner.submit(option.id)}>
              <Text style={styles.optionText}>{option.text}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <View style={styles.reviewInput}>
          <TextInput style={styles.input} value={answer} onChangeText={setAnswer} autoCapitalize="none" />
          <Pressable style={styles.smallButton} onPress={() => { runner.submit(answer); setAnswer(""); }}>
            <Text style={styles.actionText}>{STRINGS.study.answer}</Text>
          </Pressable>
        </View>
      )}
      <Pressable style={styles.secondaryButton} onPress={onClose}><Text style={styles.secondaryText}>{STRINGS.study.exit}</Text></Pressable>
    </View>
  );
}

function State({ message }: { message: string }) {
  return <View style={styles.state}><Text style={styles.stateText}>{message}</Text></View>;
}

function getStudyLessonStatus(lesson: StudyLesson, currentLessonSlug: string | null, lessonStatusByPhase: Map<number, LessonStatus>): LessonStatus {
  if (lesson.slug === currentLessonSlug) return "current";
  if (lesson.adventure_phase === null) return "open";
  return lessonStatusByPhase.get(lesson.adventure_phase) ?? "open";
}

const STUDY_STEP_PREVIEW = [
  STRINGS.study.studyStepExplain,
  STRINGS.study.studyStepUnderstand,
  STRINGS.study.studyStepPractice,
  STRINGS.study.studyStepReview,
];
