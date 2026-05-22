"use client";

import {
  ROUTES,
  STRINGS,
  adventureService,
  contentService,
  getStudyAreaTheme,
  getStudyAreaThemeVars,
} from "@linguaflow/shared-core";
import type {
  ApiAdventureChapter,
  Goal,
  Phrase,
  Scenario,
  StudyLesson,
  StudyModule,
  StudySessionData,
} from "@linguaflow/shared-core";
import { useFavoritePhraseAction, useStudySessionRunner } from "@linguaflow/shared-core/hooks/study";
import { BookOpen, Brain, CheckCircle2, Circle, ClipboardCheck, Heart, Lock, Play, RotateCcw, Sparkles, Sword, Target } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useState } from "react";
import { AdventureTransitionLink } from "@/src/components/features/adventure";
import styles from "./StudyScreen.module.css";

type StudyTab = "guided" | "scenarios";
type LessonStatus = "completed" | "current" | "locked" | "open";

export function StudyScreen() {
  const [session, setSession] = useState<StudySessionData | null>(null);
  const [chapters, setChapters] = useState<ApiAdventureChapter[]>([]);
  const [modules, setModules] = useState<StudyModule[]>([]);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [goal, setGoal] = useState<Goal | null>(null);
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
      contentService.getCurrentGoal().catch(() => null),
    ])
      .then(([nextSession, nextChapters, nextModules, nextScenarios, nextGoal]) => {
        setSession(nextSession);
        setChapters(nextChapters);
        setModules(nextModules);
        setScenarios(nextScenarios);
        setGoal(nextGoal);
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
      const lesson = phaseNumber
        ? module.lessons.find((item) => item.adventure_phase === phaseNumber)
        : module.lessons[0];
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
    contentService
      .listPhrases(currentLesson.lesson.slug)
      .then(setPhrases)
      .catch(() => setPhrases([]))
      .finally(() => setPhrasesLoading(false));
  }, [currentLesson?.lesson.slug]);

  useEffect(() => {
    setScenarioPhrasesLoading(true);
    contentService
      .listPhrases(selectedScenario ?? undefined)
      .then(setScenarioPhrases)
      .catch(() => setScenarioPhrases([]))
      .finally(() => setScenarioPhrasesLoading(false));
  }, [selectedScenario]);

  const theme = getStudyAreaTheme(goal);
  const themeVars = getStudyAreaThemeVars(theme) as CSSProperties;
  const dueCount = session?.due_count ?? 0;
  const hasReview = Boolean(session?.exercises.length);
  const canStudy = !phrasesLoading && phrases.length >= 2;
  const lessonStatusByPhase = useMemo(() => {
    const map = new Map<number, LessonStatus>();
    for (const chapter of chapters) {
      const current = chapter.progress?.current_phase ?? 1;
      for (const phase of chapter.phases) {
        map.set(phase.number, phase.is_completed ? "completed" : phase.number === current ? "current" : "locked");
      }
    }
    return map;
  }, [chapters]);

  if (loading) return <State message={STRINGS.states.loadingStudy} />;
  if (error) return <State message={STRINGS.states.studyLoadError} />;
  if (reviewOpen && session) {
    return <StudyReview exercises={session.exercises} onClose={() => setReviewOpen(false)} />;
  }
  if (lessonOpen && currentLesson && phrases.length > 0) {
    return <PhraseLessonRunner lesson={currentLesson.lesson} phrases={phrases} onClose={() => setLessonOpen(false)} />;
  }

  return (
    <main className={styles.page} style={themeVars}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <p>{STRINGS.study.title}</p>
            <h1>{STRINGS.study.headline}</h1>
          </div>
          <span>{STRINGS.study.pendingReviews(dueCount)}</span>
        </header>

        <div className={styles.tabs}>
          <button className={tab === "guided" ? styles.activeTab : styles.tab} onClick={() => setTab("guided")} type="button">
            <Sparkles size={16} />
            {STRINGS.today.tabSession}
          </button>
          <button className={tab === "scenarios" ? styles.activeTab : styles.tab} onClick={() => setTab("scenarios")} type="button">
            <BookOpen size={16} />
            {STRINGS.today.tabModules}
          </button>
        </div>

        {tab === "guided" ? (
          <div className={styles.content}>
            <section className={styles.hero}>
              <div className={styles.heroCopy}>
                <div className={styles.iconBubble}>
                  <Sword size={22} />
                </div>
                <p>{STRINGS.study.nextPhase}</p>
                <h2>{nextPhase?.phase.title ?? STRINGS.study.startAdventureTitle}</h2>
                <span>
                  {nextPhase
                    ? `${nextPhase.chapter.title} - ${STRINGS.adventure.phaseLabel(nextPhase.phase.number)}`
                    : STRINGS.study.adventureMap}
                </span>
                <small>{STRINGS.study.continueAdventureHint}</small>
              </div>
              <div className={styles.heroActions}>
                <AdventureTransitionLink className={styles.primaryAction} href={ROUTES.adventureMap}>
                  <Play size={16} />
                  {STRINGS.study.continueAdventureBtn}
                </AdventureTransitionLink>
                <button className={styles.secondaryAction} disabled={!canStudy} onClick={() => setLessonOpen(true)} type="button">
                  {STRINGS.study.studyNowBtn}
                </button>
              </div>
            </section>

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

            <ReviewCard dueCount={dueCount} disabled={!hasReview} onReview={() => setReviewOpen(true)} />
          </div>
        ) : (
          <ScenariosPanel
            loading={scenarioPhrasesLoading}
            phrases={scenarioPhrases}
            scenarios={scenarios}
            selectedScenario={selectedScenario}
            onSelectScenario={(slug) => setSelectedScenario(selectedScenario === slug ? null : slug)}
          />
        )}
      </div>
    </main>
  );
}

function CurrentLessonCard({
  currentLesson,
  phrases,
  phrasesLoading,
  onStart,
}: {
  currentLesson: { module: StudyModule; lesson: StudyLesson };
  phrases: Phrase[];
  phrasesLoading: boolean;
  onStart: () => void;
}) {
  const phraseCount = phrases.length || currentLesson.lesson.phrase_count;

  return (
    <section className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <p>{STRINGS.study.currentLesson}</p>
          <h2>{currentLesson.lesson.title || STRINGS.study.lessonFallback}</h2>
          <span>{currentLesson.module.title}</span>
        </div>
        <strong>{STRINGS.study.phrasesCount(phraseCount)}</strong>
      </div>
      <div className={styles.phraseList}>
        {phrases.slice(0, 5).map((phrase) => (
          <div className={styles.phraseRow} key={phrase.id}>
            <strong>{phrase.target_text}</strong>
            <span>{phrase.source_text}</span>
          </div>
        ))}
        {phrases.length > 5 ? <p className={styles.morePhrases}>{STRINGS.study.morePhrases(phrases.length - 5)}</p> : null}
        {!phrasesLoading && phrases.length === 0 ? <p className={styles.emptyDetail}>{STRINGS.study.noWordsDetail}</p> : null}
      </div>
      <button className={styles.lessonButton} disabled={phrasesLoading || phrases.length === 0} onClick={onStart} type="button">
        {STRINGS.study.studyPhrasesBtn(phraseCount)}
      </button>
    </section>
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
    <main className={styles.reviewPage}>
      <span>{STRINGS.study.lessonSessionTitle}</span>
      <h1>{lesson.title || STRINGS.study.lessonFallback}</h1>
      <p>{STRINGS.study.phraseProgress(index + 1, phrases.length)}</p>
      <section className={styles.lessonRunnerCard}>
        <small>{STRINGS.study.sourcePhrase}</small>
        <strong>{phrase.source_text}</strong>
        {revealed ? (
          <>
            <small>{STRINGS.study.targetPhrase}</small>
            <em>{phrase.target_text}</em>
          </>
        ) : null}
      </section>
      <button onClick={advance} type="button">
        {!revealed ? STRINGS.study.showTranslation : last ? STRINGS.study.finishLesson : STRINGS.study.nextPhrase}
      </button>
      <button className={styles.secondaryButton} onClick={onClose} type="button">{STRINGS.study.exit}</button>
    </main>
  );
}

function ReviewCard({ dueCount, disabled, onReview }: { dueCount: number; disabled: boolean; onReview: () => void }) {
  return (
    <section className={styles.reviewCard}>
      <div className={styles.reviewIcon}>
        <RotateCcw size={18} />
      </div>
      <div>
        <p>{STRINGS.study.reviewNowTitle}</p>
        <h2>{STRINGS.study.reviewNowWords(dueCount)}</h2>
        <span>{STRINGS.study.reviewNowSubtitle}</span>
      </div>
      <button disabled={disabled} onClick={onReview} type="button">
        {STRINGS.study.reviewBtn}
      </button>
    </section>
  );
}

function AdvancedStudyTrail({
  modules,
  currentLessonSlug,
  lessonStatusByPhase,
  onStartLesson,
}: {
  modules: StudyModule[];
  currentLessonSlug: string | null;
  lessonStatusByPhase: Map<number, LessonStatus>;
  onStartLesson: (lesson: StudyLesson) => void;
}) {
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
    <section className={styles.trail}>
      <div className={styles.trailHeader}>
        <div>
          <p>{STRINGS.study.pathEyebrow}</p>
          <h2>{STRINGS.study.pathTitle}</h2>
          <span>{STRINGS.study.pathDetail}</span>
        </div>
        <strong>{progress}%</strong>
      </div>
      <div className={styles.progressTrack}><span style={{ width: `${progress}%` }} /></div>
      <div className={styles.moduleList}>
        {enrichedModules.map((module) => {
          const moduleDone = module.lessons.filter((item) => item.status === "completed").length;
          return (
          <article className={styles.moduleCard} key={module.id}>
            <div className={styles.moduleHeader}>
              <div>
                <span>{STRINGS.study.moduleLabel(module.order)}</span>
                <strong>{module.title}</strong>
              </div>
              <small>{moduleDone}/{module.lessons.length}</small>
            </div>
            <div className={styles.lessonList}>
              {module.lessons.map(({ lesson, status }, index) => (
                <AdvancedLessonRow index={index + 1} key={lesson.id} lesson={lesson} status={status} onStart={() => onStartLesson(lesson)} />
              ))}
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}

function AdvancedLessonRow({
  lesson,
  status,
  index,
  onStart,
}: {
  lesson: StudyLesson;
  status: LessonStatus;
  index: number;
  onStart: () => void;
}) {
  const isCurrent = status === "current";
  const isLocked = status === "locked" || status === "open";

  return (
    <article className={`${styles.lessonRow} ${isCurrent ? styles.currentLesson : ""} ${status === "locked" ? styles.lockedLesson : ""}`}>
      <StudyTrailNode status={status} index={index} />
      <div className={styles.lessonBody}>
        <div className={styles.lessonTitleLine}>
          <strong>{lesson.title}</strong>
          {lesson.adventure_phase ? <small>{STRINGS.study.lessonPhaseRef(lesson.adventure_phase)}</small> : null}
        </div>
        <p>{lesson.description || STRINGS.study.studyLessonFallback}</p>
        <div className={styles.stepGrid}>
          {STUDY_STEP_PREVIEW.map((step, stepIndex) => {
            const done = status === "completed" || (isCurrent && stepIndex === 0);
            return (
              <span className={done ? styles.activeStep : styles.step} key={step.label}>
                <step.Icon size={14} />
                {step.label}
              </span>
            );
          })}
        </div>
        {isCurrent ? (
          <button className={styles.inlineStudyButton} onClick={onStart} type="button">
            <Play size={15} fill="currentColor" />
            {STRINGS.study.studyNowBtn}
          </button>
        ) : isLocked ? (
          <em>{STRINGS.study.studyLockedHint}</em>
        ) : null}
      </div>
      {status === "completed" ? <CheckCircle2 className={styles.statusIcon} size={18} /> : isLocked ? <Lock className={styles.statusIcon} size={16} /> : null}
    </article>
  );
}

function ScenariosPanel({
  loading,
  phrases,
  scenarios,
  selectedScenario,
  onSelectScenario,
}: {
  loading: boolean;
  phrases: Phrase[];
  scenarios: Scenario[];
  selectedScenario: string | null;
  onSelectScenario: (slug: string) => void;
}) {
  const { favoritePhrase, pendingPhraseId } = useFavoritePhraseAction();

  return (
    <section className={styles.scenarios}>
      <div className={styles.scenarioGrid}>
        {scenarios.map((scenario) => {
          const selected = selectedScenario === scenario.slug;
          return (
            <button className={selected ? styles.selectedScenario : styles.scenarioCard} key={scenario.slug} onClick={() => onSelectScenario(scenario.slug)} type="button">
              <h3>{scenario.title}</h3>
              <p>{scenario.description}</p>
              <span>{STRINGS.scenarios.phrasesCount(scenario.phrase_count)}</span>
            </button>
          );
        })}
      </div>
      {!selectedScenario ? <p className={styles.selectPrompt}>{STRINGS.scenarios.selectPrompt}</p> : null}
      {selectedScenario ? (
        <div className={styles.scenarioPhraseList}>
          {loading ? <p className={styles.emptyDetail}>{STRINGS.states.loadingStudy}</p> : null}
          {!loading && phrases.map((phrase) => (
            <article className={styles.scenarioPhraseCard} key={phrase.id}>
              <div>
                <strong>{phrase.target_text}</strong>
                <span>{phrase.source_text}</span>
              </div>
              <button aria-label={STRINGS.actions.favorite} disabled={pendingPhraseId === phrase.id} onClick={() => favoritePhrase(phrase.id)} type="button">
                <Heart size={15} />
              </button>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}

function getStudyLessonStatus(
  lesson: StudyLesson,
  currentLessonSlug: string | null,
  lessonStatusByPhase: Map<number, LessonStatus>,
): LessonStatus {
  if (lesson.slug === currentLessonSlug) return "current";
  if (lesson.adventure_phase === null) return "open";
  return lessonStatusByPhase.get(lesson.adventure_phase) ?? "open";
}

function StudyTrailNode({ status, index }: { status: LessonStatus; index: number }) {
  if (status === "completed") return <span className={styles.completedNode}><CheckCircle2 size={20} /></span>;
  if (status === "current") return <span className={styles.currentNode}><Play size={17} fill="currentColor" /></span>;
  if (status === "locked") return <span className={styles.lockedNode}><Lock size={16} /></span>;
  return <span className={styles.openNode}><Circle size={18} /><small>{index}</small></span>;
}

const STUDY_STEP_PREVIEW = [
  { label: STRINGS.study.studyStepExplain, Icon: Sparkles },
  { label: STRINGS.study.studyStepUnderstand, Icon: Brain },
  { label: STRINGS.study.studyStepPractice, Icon: Target },
  { label: STRINGS.study.studyStepReview, Icon: ClipboardCheck },
];

function StudyReview({
  exercises,
  onClose,
}: {
  exercises: NonNullable<StudySessionData["exercises"]>;
  onClose: () => void;
}) {
  const [answer, setAnswer] = useState("");
  const runner = useStudySessionRunner({ exercises, onComplete: onClose });

  if (runner.done) {
    return (
      <main className={styles.reviewPage}>
        <h1>{STRINGS.study.sessionComplete}</h1>
        <p>{STRINGS.study.sessionScore(runner.correctCount, runner.mistakes)}</p>
        <button onClick={runner.finish} type="button">{STRINGS.actions.back}</button>
      </main>
    );
  }

  if (!runner.current) return <State message={STRINGS.states.emptyReview} />;

  return (
    <main className={styles.reviewPage}>
      <span>{runner.index + 1}/{runner.total}</span>
      <h1>{runner.current.kind === "multiple_choice" ? runner.current.question : runner.current.prompt}</h1>
      <p>{runner.current.native}</p>
      {runner.current.kind === "multiple_choice" && runner.current.options ? (
        <div className={styles.reviewOptions}>
          {runner.current.options.map((option) => (
            <button key={option.id} onClick={() => runner.submit(option.id)} type="button">{option.text}</button>
          ))}
        </div>
      ) : (
        <div className={styles.reviewInput}>
          <input value={answer} onChange={(event) => setAnswer(event.target.value)} onKeyDown={(event) => {
            if (event.key === "Enter") {
              runner.submit(answer);
              setAnswer("");
            }
          }} />
          <button onClick={() => { runner.submit(answer); setAnswer(""); }} type="button">{STRINGS.study.answer}</button>
        </div>
      )}
      <button className={styles.secondaryButton} onClick={onClose} type="button">{STRINGS.study.exit}</button>
    </main>
  );
}

function State({ message }: { message: string }) {
  return <main className={styles.page}><p className={styles.state}>{message}</p></main>;
}

