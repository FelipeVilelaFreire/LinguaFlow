export const admin = {
  brand: {
    name: 'ProductName',
    adminLabel: 'Admin',
    icon: 'fa-layer-group',
  },
  common: {
    actions: 'Actions',
    all: 'All',
    cancel: 'Cancel',
    confirm: 'Confirm',
    create: 'Create',
    delete: 'Delete',
    edit: 'Edit',
    loadingData: 'Loading data...',
    noTabContent: 'No content for this tab.',
    retry: 'Try again',
    save: 'Save',
    search: 'Search',
  },
  navigation: {
    ariaLabel: 'Admin navigation',
    collapse: 'Collapse menu',
    expand: 'Expand menu',
    groups: {
      overview: 'Overview',
      operations: 'Operations',
      review: 'Review',
      commerce: 'Commerce',
      system: 'System',
    },
    items: {
      dashboard: 'Dashboard',
      members: 'Members',
      content: 'Content',
      orders: 'Orders',
      audit: 'Audit',
      trash: 'Trash',
    },
  },
  layout: {
    closeMenu: 'Close menu',
    toggleMenu: 'Toggle menu',
  },
  topBar: {
    helpTitle: 'Help',
    searchPlaceholder: 'Search admin...',
    searchShortcut: 'Ctrl K',
  },
  user: {
    fallbackName: 'Admin',
    fallbackEmail: 'admin@example.com',
    roles: {
      admin: 'Admin',
      superAdmin: 'Super admin',
    },
  },
  userMenu: {
    logout: 'Log out',
    myProfile: 'My profile',
  },
  notifications: {
    title: 'Notifications',
    empty: 'No notifications.',
    markAllRead: 'Mark all read',
  },
  profile: {
    eyebrow: 'Admin account',
    errorDescription: 'The account profile could not be loaded.',
    errorTitle: 'Profile unavailable',
    fields: {
      displayName: 'Display name',
      phone: 'Phone',
    },
    preferences: {
      title: 'Preferences',
      description: 'Language, theme, and notification defaults belong here.',
    },
    security: {
      title: 'Security',
      description: 'Password and session controls belong here.',
    },
    tabs: [
      { key: 'personal', label: 'Personal' },
      { key: 'security', label: 'Security' },
      { key: 'preferences', label: 'Preferences' },
    ],
  },
  dashboard: {
    activity: { title: 'Recent activity' },
    queues: {
      title: 'Queues',
      count: (count: number) => `${count} queues`,
    },
    eyebrow: 'Operations',
    errorDescription: 'The dashboard could not be loaded.',
    errorTitle: 'Dashboard unavailable',
    metricsAriaLabel: 'Operational metrics',
    subtitle: 'Review product health, queues, and recent activity.',
    title: 'Admin dashboard',
  },
  permissions: {
    actionUnavailable: 'You do not have permission to perform this action.',
    unauthorizedDescription: 'Your account cannot access this admin area.',
    unauthorizedTitle: 'Admin access unavailable',
  },
  transitions: {
    deleted: {
      title: 'Record deleted',
      description: 'Returning to the list with the latest data.',
      destinationLabel: 'List',
    },
    loginSuccess: {
      title: 'Opening admin',
      description: 'Loading dashboard, permissions, and operational context.',
      destinationLabel: 'Dashboard',
    },
    saved: {
      title: 'Changes saved',
      description: 'Refreshing the detail view and audit context.',
      destinationLabel: 'Detail',
    },
  },
  warnings: {
    discard: {
      title: 'Discard changes?',
      description: 'Unsaved edits will be lost.',
      confirmLabel: 'Discard',
    },
    irreversible: {
      title: 'This action cannot be undone',
      description: 'Review the impact before confirming.',
      confirmLabel: 'Continue',
    },
  },
};
