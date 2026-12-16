import { act, fireEvent, render, screen } from '@testing-library/react-native';

import App from '../App';
import { UNDO_DURATION_MS } from '../src/components/UndoBar';

// The real provider waits for native insets, so use the mock that ships with the library.
jest.mock('react-native-safe-area-context', () =>
  jest.requireActual('react-native-safe-area-context/jest/mock').default,
);

async function addTask(description: string) {
  await fireEvent.changeText(screen.getByLabelText('New task'), description);
  await fireEvent.press(screen.getByRole('button', { name: 'Add task' }));
}

const taskNames = () =>
  screen.queryAllByRole('checkbox').map((task) => task.props['aria-label'] ?? task.props.accessibilityLabel);

beforeEach(async () => {
  jest.useFakeTimers();
  await render(<App />);
});

afterEach(() => {
  jest.useRealTimers();
});

test('shows an empty state when there are no tasks', () => {
  expect(screen.getByText('No tasks yet')).toBeOnTheScreen();
});

test('adds a task, trims it and clears the input', async () => {
  await addTask('  Buy milk  ');

  expect(taskNames()).toEqual(['Buy milk']);
  expect(screen.getByLabelText('New task')).toHaveDisplayValue('');
  expect(screen.queryByText('No tasks yet')).not.toBeOnTheScreen();
});

test('does not add a blank task', async () => {
  await addTask('   ');
  await fireEvent(screen.getByLabelText('New task'), 'submitEditing');

  expect(taskNames()).toEqual([]);
});

test('marks a task as complete and back to incomplete', async () => {
  await addTask('Buy milk');
  const task = () => screen.getByRole('checkbox', { name: 'Buy milk' });

  await fireEvent.press(task());
  expect(task()).toBeChecked();
  expect(screen.getByText('Buy milk')).toHaveStyle({ textDecorationLine: 'line-through' });
  expect(screen.getByText('1 of 1 completed')).toBeOnTheScreen();

  await fireEvent.press(task());
  expect(task()).not.toBeChecked();
});

test('deletes only the chosen task', async () => {
  await addTask('First');
  await addTask('Second');

  await fireEvent.press(screen.getByRole('button', { name: 'Delete First' }));

  expect(taskNames()).toEqual(['Second']);
});

test('undo puts a deleted task back in its place', async () => {
  await addTask('First');
  await addTask('Second');
  await addTask('Third');

  await fireEvent.press(screen.getByRole('button', { name: 'Delete Second' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Undo delete' }));

  expect(taskNames()).toEqual(['Third', 'Second', 'First']);
});

test('undo keeps the original order when a task was added after the deletion', async () => {
  await addTask('First');
  await addTask('Second');
  await addTask('Third');

  await fireEvent.press(screen.getByRole('button', { name: 'Delete Second' }));
  await addTask('Fourth');
  await fireEvent.press(screen.getByRole('button', { name: 'Undo delete' }));

  expect(taskNames()).toEqual(['Fourth', 'Third', 'Second', 'First']);
});

test('hides the undo bar after a few seconds', async () => {
  await addTask('First');
  await fireEvent.press(screen.getByRole('button', { name: 'Delete First' }));
  expect(screen.getByRole('button', { name: 'Undo delete' })).toBeOnTheScreen();

  await act(async () => {
    jest.advanceTimersByTime(UNDO_DURATION_MS);
  });

  expect(screen.queryByRole('button', { name: 'Undo delete' })).not.toBeOnTheScreen();
});
