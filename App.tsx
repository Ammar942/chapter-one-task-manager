import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Header } from './src/components/Header';
import { TaskInput } from './src/components/TaskInput';
import { TaskList } from './src/components/TaskList';
import { UndoBar } from './src/components/UndoBar';
import { colors } from './src/theme';
import type { Task } from './src/types';

interface DeletedTask {
  task: Task;
  index: number;
}

/** Owns all task state and passes data and callbacks down as props. */
export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [lastDeleted, setLastDeleted] = useState<DeletedTask | null>(null);
  const nextId = useRef(1);

  const addTask = (description: string) => {
    const task: Task = { id: String(nextId.current++), description, completed: false };
    setTasks((current) => [task, ...current]);
    // New tasks go on top, so a deleted task's saved position moves down by one.
    setLastDeleted((deleted) => deleted && { ...deleted, index: deleted.index + 1 });
  };

  const toggleTask = (id: string) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  };

  const deleteTask = (id: string) => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) return;
    setLastDeleted({ task: tasks[index], index });
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  const undoDelete = () => {
    if (!lastDeleted) return;
    const { task, index } = lastDeleted;
    // Put the task back where it was instead of at the top of the list.
    setTasks((current) => [...current.slice(0, index), task, ...current.slice(index)]);
    setLastDeleted(null);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <View style={styles.content}>
          <Header total={tasks.length} completed={tasks.filter((task) => task.completed).length} />
          <TaskInput onAdd={addTask} />
          <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
          {lastDeleted && (
            <UndoBar
              // A new key restarts the timer when another task is deleted.
              key={lastDeleted.task.id}
              description={lastDeleted.task.description}
              onUndo={undoDelete}
              onDismiss={() => setLastDeleted(null)}
            />
          )}
        </View>
      </SafeAreaView>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 600, // Keeps lines readable on tablets and web.
    alignSelf: 'center',
    paddingHorizontal: 20,
  },
});
