export const STRINGS = {
  notifications: {
    title: 'Notifications',
    fallback: {
      title: 'Notification',
      message: 'You have a new update.',
    },
    entities: {
      user: 'Someone',
      entity: 'item',
    },
    actions: {
      accept: 'Accept',
      reject: 'Reject',
      markAllRead: 'Mark all as read',
    },
    messages: {
      invite: (actor: string) => ({
        title: 'New invite',
        message: `${actor} sent you an invite.`,
      }),
      contentCreated: (entity: string) => ({
        title: 'New content',
        message: `${entity} is available.`,
      }),
      paymentReminder: {
        title: 'Payment reminder',
        message: 'A payment needs your attention.',
      },
      assignmentReceived: (entity: string) => ({
        title: 'New assignment',
        message: `${entity} is ready for you.`,
      }),
      profileUpdated: {
        title: 'Profile updated',
        message: 'Your profile changes were saved.',
      },
      welcome: {
        title: 'Welcome',
        message: 'Your account is ready.',
      },
    },
  },
};
