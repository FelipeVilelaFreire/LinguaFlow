import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useOnboardingFlow } from '@project/shared-core/client';
import TransitionScreen from './TransitionScreen.example';
import { useTheme } from '../../theme/useTheme';
import { createStyles } from './OnboardingFlowScreen.styles';

const OnboardingFlowScreen = () => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const vm = useOnboardingFlow();

  if (vm.isComplete) return <TransitionScreen kind="onboardingComplete" />;

  return (
    <View style={styles.screen}>
      <Text style={styles.progress}>{vm.progressLabel}</Text>
      <View style={styles.trail}>
        {vm.steps.map((step) => (
          <View key={step.key} style={[styles.trailItem, step.isComplete && styles.trailItemComplete]}>
            <Text style={styles.trailText}>{step.label}</Text>
          </View>
        ))}
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>{vm.currentStep.title}</Text>
        <Text style={styles.description}>{vm.currentStep.description}</Text>
      </View>
      <View style={styles.actions}>
        <Pressable style={styles.secondaryButton} disabled={!vm.canGoBack} onPress={vm.goBack}>
          <Text style={styles.secondaryText}>{vm.backLabel}</Text>
        </Pressable>
        <Pressable style={styles.primaryButton} onPress={vm.goNext}>
          <Text style={styles.primaryText}>{vm.nextLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default OnboardingFlowScreen;

