import React from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { createStyles } from './BottomModal.styles';

type BottomModalProps = {
  visible: boolean;
  closeIcon: string;
  closeLabel: string;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  onClose: () => void;
};

const BottomModal = ({
  visible,
  closeIcon,
  closeLabel,
  title,
  children,
  footer,
  onClose,
}: BottomModalProps) => {
  const theme = useTheme();
  const styles = createStyles(theme);

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <View style={styles.layer}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <Pressable
              onPress={onClose}
              style={styles.closeButton}
              accessibilityRole="button"
              accessibilityLabel={closeLabel}
            >
              <Text style={styles.closeText}>{closeIcon}</Text>
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
          {footer && <View style={styles.footer}>{footer}</View>}
        </View>
      </View>
    </Modal>
  );
};

export default BottomModal;
