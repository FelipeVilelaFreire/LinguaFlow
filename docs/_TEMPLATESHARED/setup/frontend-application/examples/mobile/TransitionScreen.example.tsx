import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useTransitionState } from '@project/shared-core/client';
import { useTheme } from '../../theme/useTheme';
import { createStyles } from './TransitionScreen.styles';

const TransitionScreen = ({ kind }) => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const vm = useTransitionState(kind, { isBlocking: true });

  return (
    <View style={styles.screen} accessibilityState={{ busy: vm.isBlocking }}>
      <ActivityIndicator color={theme.colors.primary} />
      <Text style={styles.title}>{vm.title}</Text>
      <Text style={styles.description}>{vm.description}</Text>
      <Text style={styles.destination}>{vm.destinationLabel}</Text>
    </View>
  );
};

export default TransitionScreen;

