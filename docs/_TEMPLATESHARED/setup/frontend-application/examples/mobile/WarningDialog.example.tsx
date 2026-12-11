import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { createStyles } from './WarningDialog.styles';

const WarningDialog = ({
  visible,
  tone = 'warning',
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}) => {
  const theme = useTheme();
  const styles = createStyles(theme);

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
      <View style={styles.layer}>
        <Pressable style={styles.backdrop} onPress={onCancel} />
        <View style={[styles.dialog, tone === 'danger' && styles.dangerDialog]}>
          <View style={styles.copy}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>
          <View style={styles.actions}>
            <Pressable style={styles.secondaryButton} onPress={onCancel}>
              <Text style={styles.secondaryText}>{cancelLabel}</Text>
            </Pressable>
            <Pressable style={styles.primaryButton} onPress={onConfirm}>
              <Text style={styles.primaryText}>{confirmLabel}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default WarningDialog;

