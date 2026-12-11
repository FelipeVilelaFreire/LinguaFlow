import React from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { createProfileService, useProfileScreen } from '@project/shared-core/client';
import { mobileHttpClient } from '../../services/mobileHttpClient';
import EmptyState from './EmptyState.example';
import LoadingState from './LoadingState.example';
import { useTheme } from '../../theme/useTheme';
import { createStyles } from './ProfileScreen.styles';

const profileService = createProfileService(mobileHttpClient);

const ProfileScreen = ({ navigation }) => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const vm = useProfileScreen(profileService);

  if (vm.loading) return <LoadingState />;
  if (vm.error || !vm.profile) return <EmptyState tone="error" title={vm.error ?? vm.title} />;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          {vm.profile.avatarUrl ? (
            <Image source={{ uri: vm.profile.avatarUrl }} style={styles.avatarImage} />
          ) : (
            <Text style={styles.avatarText}>{vm.profile.displayName.slice(0, 1)}</Text>
          )}
        </View>
        <View style={styles.identity}>
          <Text style={styles.eyebrow}>{vm.title}</Text>
          <Text style={styles.title}>{vm.profile.displayName}</Text>
          <Text style={styles.email}>{vm.profile.email}</Text>
        </View>
        <Pressable style={styles.editButton} onPress={() => navigation.navigate('ProfileEdit')}>
          <Text style={styles.editText}>{vm.editLabel}</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{vm.sections.account}</Text>
        <Text style={styles.body}>{vm.profile.bio}</Text>
        <Text style={styles.badge}>{vm.visibilityLabel}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{vm.sections.modes}</Text>
        <View style={styles.chips}>
          {vm.profile.modes.map((mode) => (
            <Text key={mode} style={styles.chip}>{vm.modeLabels[mode]}</Text>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{vm.sections.stats}</Text>
        <View style={styles.stats}>
          {vm.profile.stats.map((item) => (
            <View key={item.key} style={styles.stat}>
              <Text style={styles.statLabel}>{item.label}</Text>
              <Text style={styles.statValue}>{item.value}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;

