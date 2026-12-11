export const createStyles = (theme, tone = 'default') => ({
  empty: {
    minHeight: 260,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.xl,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: theme.radii.full,
    backgroundColor: tone === 'error' ? theme.colors.dangerSoft : theme.colors.primarySoft,
  },
  title: {
    color: theme.colors.textPrimary,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.lg,
    textAlign: 'center',
  },
  description: {
    color: theme.colors.textSecondary,
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSizes.md,
    textAlign: 'center',
  },
});
