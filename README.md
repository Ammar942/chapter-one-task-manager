# Task Manager

A small task manager built with React Native and Expo for the Chapter One tech screen.

## Features

- **Add a task** with a short description (up to 120 characters). Blank tasks are ignored.
- **Mark a task as complete** by tapping it. Completed tasks get a filled checkbox and struck-through text. Tap again to undo.
- **Delete a task** with its Delete button. An Undo bar stays on screen for 5 seconds in case it was a mistake.
- **See all tasks** in one list, newest first, with a progress bar showing how many are done.

Tasks live in component state only, as the brief asks, so they are cleared when the app is closed or reloaded.

## Running the app

You need a current Node.js LTS release and npm.

```bash
npm install
npm start
```

Then choose where to open it:

- **Phone:** scan the QR code with [Expo Go](https://expo.dev/go). The phone and computer must be on the same network.
- **Android emulator:** press `a`.
- **iOS simulator (macOS only):** press `i`.
- **Browser:** press `w`.

## Tests and checks

```bash
npm test
npm run typecheck
npm run lint
```

## Project structure

```
App.tsx                  Task state, and the add / complete / delete / undo logic
src/components/
  Header.tsx             Title and progress
  TaskInput.tsx          Text field and Add button
  TaskList.tsx           FlatList and empty state
  TaskItem.tsx           One task row
  UndoBar.tsx            Message shown after a deletion
src/theme.ts             Colors
src/types.ts             Task type
__tests__/App.test.tsx   Tests for the main user flows
```

`App` owns the tasks with `useState` and passes data and callbacks down as props. `TaskInput` keeps only the text being typed. With one screen and one list, a context or state library would add code without solving a problem.

## Third-party libraries

| Library | Purpose |
| --- | --- |
| `expo`, `expo-status-bar` | Project tooling, and the status bar style |
| `react-native-safe-area-context` | Keeps content clear of notches and system bars |
| `react-native-web`, `react-dom` | Let the app run in a browser |
| `jest`, `jest-expo`, `@testing-library/react-native` | Tests (development only) |
| `typescript`, `eslint`, `eslint-config-expo` | Type checking and linting (development only) |

The interface uses React Native's own components, with no UI library.
