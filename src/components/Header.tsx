import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

interface HeaderProps {
  total: number;
  completed: number;
}

export function Header({ total, completed }: HeaderProps) {
  const progress = total === 0 ? 0 : (completed / total) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        My tasks
      </Text>
      {/* Always rendered, so the input below does not move when the first task is added. */}
      <Text style={styles.summary}>
        {completed} of {total} completed
      </Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },
  summary: {
    marginTop: 4,
    fontSize: 15,
    color: colors.textMuted,
  },
  track: {
    height: 6,
    marginTop: 12,
    borderRadius: 3,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
});
