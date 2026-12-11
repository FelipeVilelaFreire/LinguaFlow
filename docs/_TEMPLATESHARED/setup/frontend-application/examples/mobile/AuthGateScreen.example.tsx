import React, { useEffect } from 'react';
import { View } from 'react-native';
import { createAuthService, useAuthGate } from '@project/shared-core/client';
import { mobileHttpClient } from '../../services/mobileHttpClient';
import EmptyState from './EmptyState.example';
import LoadingState from './LoadingState.example';
import { useTheme } from '../../theme/useTheme';
import { createStyles } from './AuthGateScreen.styles';

const authService = createAuthService(mobileHttpClient);

const AuthGateScreen = ({ navigation, route }) => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const vm = useAuthGate(authService, route.params?.area ?? 'app');

  useEffect(() => {
    if (vm.canEnterApp) navigation.replace('Home');
  }, [navigation, vm.canEnterApp]);

  if (vm.isLoading) return <LoadingState />;
  if (vm.canEnterApp) return <LoadingState />;

  const action = vm.status === 'onboardingRequired'
    ? () => navigation.replace('Onboarding')
    : vm.status === 'unauthenticated'
      ? () => navigation.replace('Login')
      : undefined;

  return (
    <View style={styles.screen}>
      <EmptyState
        tone={vm.isUnauthorized ? 'error' : 'default'}
        title={vm.title}
        description={vm.subtitle}
        actionLabel={action ? vm.primaryActionLabel : undefined}
        onAction={action}
      />
    </View>
  );
};

export default AuthGateScreen;
