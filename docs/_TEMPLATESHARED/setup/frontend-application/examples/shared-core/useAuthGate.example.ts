import { useEffect, useMemo, useState } from 'react';
import type { AuthViewModel, Session } from './authTypes.example';
import { authStrings as S } from './authStrings.example';
import { canAccessAdmin } from './permissionHelpers.example';

export const useAuthGate = (
  service: { getSession(): Promise<Session> },
  area: 'app' | 'admin' = 'app'
): AuthViewModel => {
  const [session, setSession] = useState<Session | null>(null);
  const [status, setStatus] = useState<AuthViewModel['status']>('checking');

  useEffect(() => {
    let cancelled = false;
    setStatus('checking');

    service.getSession()
      .then((next) => {
        if (cancelled) return;
        setSession(next);
        setStatus(next.status);
      })
      .catch(() => {
        if (!cancelled) setStatus('unauthenticated');
      });

    return () => { cancelled = true; };
  }, [service]);

  return useMemo(() => {
    const copy = S.states[status];
    const adminAllowed = canAccessAdmin(session);
    const unauthorized = area === 'admin' && status === 'authenticated' && !adminAllowed;
    const effectiveStatus = unauthorized ? 'unauthorized' : status;
    const effectiveCopy = S.states[effectiveStatus];

    return {
      status: effectiveStatus,
      user: session?.user ?? null,
      title: effectiveCopy.title ?? copy.title,
      subtitle: effectiveCopy.subtitle ?? copy.subtitle,
      primaryActionLabel: effectiveStatus === 'onboardingRequired'
        ? S.actions.startOnboarding
        : S.actions.continue,
      secondaryActionLabel: effectiveStatus === 'unauthenticated'
        ? S.actions.goToLogin
        : S.actions.retry,
      canEnterApp: effectiveStatus === 'authenticated',
      canAccessAdmin: adminAllowed,
      isLoading: effectiveStatus === 'checking',
      isUnauthorized: effectiveStatus === 'unauthorized',
    };
  }, [area, session, status]);
};

