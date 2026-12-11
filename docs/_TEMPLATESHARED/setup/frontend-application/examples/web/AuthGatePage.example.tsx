'use client';

import { useEffect } from 'react';
import { createAuthService, useAuthGate } from '@project/shared-core/client';
import { webHttpClient } from '@/src/services/webHttpClient';
import LoadingState from '../ui/LoadingState.example';
import EmptyState from '../ui/EmptyState.example';
import styles from './AuthGatePage.module.css';

const authService = createAuthService(webHttpClient);

type AuthGatePageProps = {
  area?: 'app' | 'admin';
  onContinue: () => void;
  onLogin: () => void;
  onOnboarding: () => void;
};

const AuthGatePage = ({ area = 'app', onContinue, onLogin, onOnboarding }: AuthGatePageProps) => {
  const vm = useAuthGate(authService, area);

  useEffect(() => {
    if (vm.canEnterApp) onContinue();
  }, [onContinue, vm.canEnterApp]);

  if (vm.isLoading) return <LoadingState />;
  if (vm.canEnterApp) return <LoadingState />;

  const action = vm.status === 'onboardingRequired'
    ? onOnboarding
    : vm.status === 'unauthenticated'
      ? onLogin
      : undefined;

  return (
    <main className={styles.page}>
      <EmptyState
        tone={vm.isUnauthorized ? 'error' : 'default'}
        title={vm.title}
        description={vm.subtitle}
        actionLabel={action ? vm.primaryActionLabel : undefined}
        onAction={action}
      />
    </main>
  );
};

export default AuthGatePage;
