import React from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { createEntityService, useEntityDetail } from '@project/shared-core/client';
import { mobileHttpClient } from '../../services/mobileHttpClient';
import BottomModal from './BottomModal.example';
import EmptyState from './EmptyState.example';
import LoadingState from './LoadingState.example';
import { useTheme } from '../../theme/useTheme';
import { createStyles } from './EntityDetailScreen.styles';

const service = createEntityService(mobileHttpClient);

const EntityDetailScreen = ({ route }) => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const vm = useEntityDetail(service, route.params.id);

  if (vm.loading) return <LoadingState />;
  if (vm.error || !vm.entity) return <EmptyState tone="error" title={vm.error ?? vm.title} />;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          {vm.entity.coverImageUrl && (
            <Image source={{ uri: vm.entity.coverImageUrl }} style={styles.heroImage} />
          )}
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.status}>{vm.labels.status[vm.entity.status]}</Text>
          <Text style={styles.title}>{vm.title}</Text>
          <Text style={styles.summary}>{vm.entity.summary}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{vm.sections[0].label}</Text>
          <Text style={styles.sectionText}>{vm.entity.summary}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{vm.sections[1].label}</Text>
          <Text style={styles.sectionText}>{vm.entity.locationLabel}</Text>
        </View>
      </ScrollView>

      <Pressable style={styles.footer} onPress={vm.openInfo}>
        <Text style={styles.footerAction}>{vm.primaryActionLabel}</Text>
      </Pressable>

      <BottomModal
        visible={vm.isInfoOpen}
        title={vm.title}
        closeIcon={vm.labels.closeIcon}
        closeLabel={vm.labels.close}
        onClose={vm.closeInfo}
      >
        <Text style={styles.sectionText}>{vm.entity.summary}</Text>
      </BottomModal>
    </View>
  );
};

export default EntityDetailScreen;
