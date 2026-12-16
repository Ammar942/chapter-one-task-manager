import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors } from '../theme';

const MAX_LENGTH = 120;

interface TaskInputProps {
  onAdd: (description: string) => void;
}

export function TaskInput({ onAdd }: TaskInputProps) {
  const [text, setText] = useState('');
  const [focused, setFocused] = useState(false);

  const description = text.trim();
  const canAdd = description.length > 0;

  const submit = () => {
    if (!canAdd) return;
    onAdd(description);
    setText('');
  };

  return (
    <View style={styles.row}>
      <TextInput
        style={[styles.input, focused && styles.inputFocused]}
        value={text}
        onChangeText={setText}
        onSubmitEditing={submit}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="What do you need to do?"
        placeholderTextColor={colors.textMuted}
        accessibilityLabel="New task"
        maxLength={MAX_LENGTH}
        returnKeyType="done"
        submitBehavior="submit" // Keeps the keyboard open to add several tasks in a row.
      />
      <Pressable
        onPress={submit}
        disabled={!canAdd}
        accessibilityRole="button"
        accessibilityLabel="Add task"
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          !canAdd && styles.buttonDisabled,
        ]}
      >
        <Text style={styles.buttonText}>Add</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surface,
    fontSize: 16,
    color: colors.text,
  },
  inputFocused: {
    borderColor: colors.primary,
    outlineWidth: 0, // Web only: the border already shows focus.
  },
  button: {
    minHeight: 48,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: colors.primary,
  },
  buttonPressed: {
    backgroundColor: colors.primaryPressed,
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.onDark,
  },
});
