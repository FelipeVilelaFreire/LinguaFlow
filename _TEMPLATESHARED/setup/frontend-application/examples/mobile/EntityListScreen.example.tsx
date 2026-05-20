import React from 'react';
import { FlatList, TextInput, View } from 'react-native';
import { createEntityService, useEntityList } from '@project/shared-core/client';
import { mobileHttpClient } from '../../services/mobileHttpClient';
import EntityCard from './EntityCard.example';
import EmptyState from './EmptyState.example';
import LoadingState from './LoadingState.example';
import { createStyles } from './EntityListScreen.styles';
import { useTheme } from '../../theme/useTheme';

const service = createEntityService(mobileHttpClient);

const EntityListScreen = ({ navigation }) => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const vm = useEntityList(service);

  if (vm.loading) return <LoadingState />;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TextInput
          value={vm.search}
          onChangeText={vm.setSearch}
          placeholder={vm.searchPlaceholder}
          placeholderTextColor={theme.colors.textMuted}
          style={styles.search}
        />
      </View>

      {vm.error ? (
        <EmptyState tone="error" title={vm.error} />
      ) : vm.entities.length === 0 ? (
        <EmptyState title={vm.emptyTitle} description={vm.emptyDescription} />
      ) : (
        <FlatList
          data={vm.entities}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <EntityCard
              entity={item}
              labels={vm.cardLabels}
              onPress={() => navigation.navigate('EntityDetail', { id: item.id })}
            />
          )}
        />
      )}
    </View>
  );
};

export default EntityListScreen;
