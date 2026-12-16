import { FlatList, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';
import type { Task } from '../types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(task) => task.id}
      renderItem={({ item }) => <TaskItem task={item} onToggle={onToggle} onDelete={onDelete} />}
      ListEmptyComponent={EmptyState}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled" // Lets a tap reach a task while the keyboard is open.
    />
  );
}

function EmptyState() {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>No tasks yet</Text>
      <Text style={styles.emptyText}>Add your first task above.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: 10,
    paddingBottom: 96, // Leaves room for the undo bar.
  },
  empty: {
    alignItems: 'center',
    paddingTop: 64,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  emptyText: {
    marginTop: 4,
    fontSize: 15,
    color: colors.textMuted,
  },
});
