export const authStrings = {
  actions: {
    continue: 'Continue',
    goToLogin: 'Go to login',
    retry: 'Try again',
    startOnboarding: 'Start setup',
  },
  states: {
    authenticated: {
      title: 'Welcome back',
      subtitle: 'Your workspace is ready.',
    },
    blocked: {
      title: 'Account unavailable',
      subtitle: 'Contact support before continuing.',
    },
    checking: {
      title: 'Checking your session',
      subtitle: 'This only takes a moment.',
    },
    onboardingRequired: {
      title: 'Finish setup',
      subtitle: 'Complete the required steps before entering the app.',
    },
    unauthenticated: {
      title: 'Sign in required',
      subtitle: 'Use your account to continue.',
    },
    unauthorized: {
      title: 'Access unavailable',
      subtitle: 'Your account does not have permission for this area.',
    },
  },
};

