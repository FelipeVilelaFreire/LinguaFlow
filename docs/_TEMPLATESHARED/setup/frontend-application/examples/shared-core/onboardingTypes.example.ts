export type OnboardingStepKey = 'profile' | 'preferences' | 'firstEntity' | 'complete';

export type OnboardingStep = {
  key: OnboardingStepKey;
  label: string;
  title: string;
  description: string;
  isComplete: boolean;
};

export type OnboardingViewModel = {
  title: string;
  subtitle: string;
  currentStep: OnboardingStep;
  steps: OnboardingStep[];
  progressLabel: string;
  nextLabel: string;
  backLabel: string;
  finishLabel: string;
  canGoBack: boolean;
  isComplete: boolean;
  goBack: () => void;
  goNext: () => void;
};

