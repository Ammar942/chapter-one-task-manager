import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

export const UNDO_DURATION_MS = 5000;

interface UndoBarProps {
  description: string;
  onUndo: () => void;
  onDismiss: () => void;
}

/** Confirms a deletion and gives the user a few seconds to take it back. */
export function UndoBar({ description, onUndo, onDismiss }: UndoBarProps) {
  // Holds the latest callback so a parent re-render does not restart the timer.
  const dismiss = useRef(onDismiss);

  useEffect(() => {
    dismiss.current = onDismiss;
  }, [onDismiss]);

  useEffect(() => {
    const timer = setTimeout(() => dismiss.current(), UNDO_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.bar} accessibilityLiveRegion="polite">
      <Text style={styles.message} numberOfLines={1}>
        Deleted “{description}”
      </Text>
      <Pressable
        onPress={onUndo}
        role="button"
        aria-label="Undo delete"
        style={({ pressed }) => [styles.undo, pressed && styles.undoPressed]}
      >
        <Text style={styles.undoText}>Undo</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 6,
    borderRadius: 10,
    backgroundColor: colors.text,
  },
  message: {
    flex: 1,
    fontSize: 15,
    color: colors.onDark,
  },
  undo: {
    minHeight: 48,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  undoPressed: {
    opacity: 0.6,
  },
  undoText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.undo,
  },
});
