import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { createStyles } from './EmptyState.styles';

const EmptyState = ({ title, description, tone = 'default' }) => {
  const theme = useTheme();
  const styles = createStyles(theme, tone);

  return (
    <View style={styles.empty}>
      <View style={styles.icon} />
      <Text style={styles.title}>{title}</Text>
      {!!description && <Text style={styles.description}>{description}</Text>}
    </View>
  );
};

export default EmptyState;
