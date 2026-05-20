'use client';

import { useTransitionState } from '@project/shared-core/client';
import styles from './TransitionScreen.module.css';

type TransitionScreenProps = {
  kind: 'authSuccess' | 'onboardingComplete' | 'saved';
};

const TransitionScreen = ({ kind }: TransitionScreenProps) => {
  const vm = useTransitionState(kind, { isBlocking: true });

  return (
    <main className={styles.page} aria-busy={vm.isBlocking}>
      <section className={styles.panel}>
        <span className={styles.spinner} />
        <h1>{vm.title}</h1>
        <p>{vm.description}</p>
        <small>{vm.destinationLabel}</small>
      </section>
    </main>
  );
};

export default TransitionScreen;

