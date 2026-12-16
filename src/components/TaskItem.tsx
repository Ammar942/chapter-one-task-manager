import { useEffect, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../theme';
import type { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  // Fades the row in when a task is added or restored.
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 200,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [opacity]);

  return (
    <Animated.View style={[styles.row, task.completed && styles.rowCompleted, { opacity }]}>
      <Pressable
        onPress={() => onToggle(task.id)}
        role="checkbox"
        aria-checked={task.completed}
        aria-label={task.description}
        style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}
      >
        <Text style={[styles.checkbox, task.completed && styles.checkboxChecked]}>
          {task.completed ? '✓' : ''}
        </Text>
        <Text style={[styles.description, task.completed && styles.descriptionCompleted]}>
          {task.description}
        </Text>
      </Pressable>
      <Pressable
        onPress={() => onDelete(task.id)}
        role="button"
        aria-label={`Delete ${task.description}`}
        style={({ pressed }) => [styles.delete, pressed && styles.deletePressed]}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  rowCompleted: {
    backgroundColor: colors.background,
  },
  toggle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    paddingVertical: 12,
    paddingLeft: 14,
  },
  pressed: {
    opacity: 0.6,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: colors.textMuted,
    borderRadius: 6,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
    textAlign: 'center',
    color: colors.onDark,
    overflow: 'hidden',
  },
  checkboxChecked: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  description: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
    color: colors.text,
  },
  descriptionCompleted: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  delete: {
    minHeight: 44,
    marginHorizontal: 6,
    paddingHorizontal: 10,
    justifyContent: 'center',
    borderRadius: 8,
  },
  deletePressed: {
    backgroundColor: colors.dangerSoft,
  },
  deleteText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.danger,
  },
});
