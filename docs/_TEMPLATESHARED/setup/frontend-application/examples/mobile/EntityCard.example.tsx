import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import type { Entity, EntityStatus } from '@project/shared-core/client';
import { useTheme } from '../../theme/useTheme';
import { createStyles } from './EntityCard.styles';

type EntityCardProps = {
  entity: Entity;
  labels: {
    category: string;
    location: string;
    status: Record<EntityStatus, string>;
  };
  onPress: () => void;
};

const EntityCard = ({ entity, labels, onPress }: EntityCardProps) => {
  const theme = useTheme();
  const styles = createStyles(theme);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.media}>
        {entity.coverImageUrl ? (
          <Image source={{ uri: entity.coverImageUrl }} style={styles.image} />
        ) : (
          <Text style={styles.fallback}>{entity.displayName.slice(0, 1).toUpperCase()}</Text>
        )}
      </View>
      <View style={styles.body}>
        <View style={styles.heading}>
          <Text style={styles.title}>{entity.displayName}</Text>
          <Text style={styles.badge}>{labels.status[entity.status]}</Text>
        </View>
        <Text style={styles.summary} numberOfLines={2}>{entity.summary}</Text>
        {!!entity.categoryName && (
          <Text style={styles.meta}>{labels.category}: {entity.categoryName}</Text>
        )}
        {!!entity.locationLabel && (
          <Text style={styles.meta}>{labels.location}: {entity.locationLabel}</Text>
        )}
      </View>
    </Pressable>
  );
};

export default EntityCard;
