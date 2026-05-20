import { useMemo, useState } from 'react';
import type { OnboardingStep, OnboardingStepKey, OnboardingViewModel } from './onboardingTypes.example';
import { onboardingStrings as S } from './onboardingStrings.example';

const STEP_KEYS: OnboardingStepKey[] = ['profile', 'preferences', 'firstEntity', 'complete'];

export const useOnboardingFlow = (): OnboardingViewModel => {
  const [index, setIndex] = useState(0);

  return useMemo(() => {
    const steps: OnboardingStep[] = STEP_KEYS.map((key, stepIndex) => ({
      key,
      label: S.steps[key].label,
      title: S.steps[key].title,
      description: S.steps[key].description,
      isComplete: stepIndex < index,
    }));
    const currentStep = steps[index];
    const isComplete = currentStep.key === 'complete';

    return {
      title: S.title,
      subtitle: S.subtitle,
      currentStep,
      steps,
      progressLabel: S.progress(index + 1, steps.length),
      nextLabel: S.actions.next,
      backLabel: S.actions.back,
      finishLabel: S.actions.finish,
      canGoBack: index > 0,
      isComplete,
      goBack: () => setIndex((current) => Math.max(0, current - 1)),
      goNext: () => setIndex((current) => Math.min(STEP_KEYS.length - 1, current + 1)),
    };
  }, [index]);
};

