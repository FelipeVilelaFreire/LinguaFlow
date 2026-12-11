import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { styles } from './LoadingState.styles';

const LoadingState = () => {
  const theme = useTheme();
  return (
    <View style={styles.container}>
      <ActivityIndicator color={theme.colors.primary} />
    </View>
  );
};

export default LoadingState;
