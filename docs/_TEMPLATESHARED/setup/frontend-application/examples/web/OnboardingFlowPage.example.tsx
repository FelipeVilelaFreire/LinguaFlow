'use client';

import { useOnboardingFlow } from '@project/shared-core/client';
import TransitionScreen from './TransitionScreen.example';
import styles from './OnboardingFlowPage.module.css';

const OnboardingFlowPage = () => {
  const vm = useOnboardingFlow();

  if (vm.isComplete) return <TransitionScreen kind="onboardingComplete" />;

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <p className={styles.progress}>{vm.progressLabel}</p>
        <ol className={styles.trail}>
          {vm.steps.map((step) => (
            <li key={step.key} data-complete={step.isComplete}>
              {step.label}
            </li>
          ))}
        </ol>
        <div className={styles.copy}>
          <h1>{vm.currentStep.title}</h1>
          <p>{vm.currentStep.description}</p>
        </div>
        <footer className={styles.actions}>
          <button type="button" disabled={!vm.canGoBack} onClick={vm.goBack}>
            {vm.backLabel}
          </button>
          <button type="button" onClick={vm.goNext}>
            {vm.nextLabel}
          </button>
        </footer>
      </section>
    </main>
  );
};

export default OnboardingFlowPage;

