export const onboardingStrings = {
  actions: {
    back: 'Back',
    finish: 'Finish setup',
    next: 'Continue',
  },
  progress: (current: number, total: number) => `Step ${current} of ${total}`,
  subtitle: 'Set up the minimum information needed for a useful first session.',
  title: 'Workspace setup',
  steps: {
    complete: {
      label: 'Done',
      title: 'Setup complete',
      description: 'You can now enter the product.',
    },
    firstEntity: {
      label: 'First item',
      title: 'Create your first useful record',
      description: 'Seed the first object users will interact with.',
    },
    preferences: {
      label: 'Preferences',
      title: 'Choose product preferences',
      description: 'Set language, defaults, and notification choices.',
    },
    profile: {
      label: 'Profile',
      title: 'Confirm your profile',
      description: 'Make sure your public identity is ready.',
    },
  },
};

