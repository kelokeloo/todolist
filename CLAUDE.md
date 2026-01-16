# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Architecture Overview

This is a client-side only TodoList application with no backend server.

### Tech Stack
- **React 19** with TypeScript
- **Vite** for build tooling
- **Zustand** for state management
- **TailwindCSS** for styling
- **LocalStorage** for data persistence

### State Management Pattern

The app uses Zustand with a centralized store (`src/store/todoStore.ts`). All state mutations automatically persist to LocalStorage via the `storage` utility. The key pattern is:

1. **State mutations** happen in the store's actions
2. **Persistence** is triggered immediately after each state update via `storage.set()`
3. **Initialization** happens in `App.tsx` via `useTodoStore.getState().loadTodos()`

### Data Flow

```
User Action → Component → Store Action → State Update → LocalStorage Persist → Re-render
```

Components use Zustand's selector API to subscribe to specific state slices:
```typescript
const todos = useTodoStore((state) => state.todos);
const addTodo = useTodoStore((state) => state.addTodo);
```

### Storage Utility

The `storage` utility (`src/utils/storage.ts`) provides a type-safe wrapper around LocalStorage with a fixed key (`todolist_data`). It handles JSON serialization/deserialization and error catching.

### Type Definitions

Core types are defined in `src/types/todo.ts`. The `Todo` interface includes:
- `id`: string timestamp
- `text`: task content
- `completed`: boolean status
- `createdAt`: timestamp

### Component Structure

- **TodoForm**: Handles task creation with form validation
- **TodoList**: Groups todos by completion status, renders empty state
- **TodoItem**: Individual task with inline edit mode, hover actions for edit/delete
- **App**: Root component, loads initial data, displays progress stats

## Styling

Uses TailwindCSS utility classes. The design system:
- Colors: Blue/indigo gradients for backgrounds, blue-500 for primary actions
- Spacing: Standard Tailwind scale
- Components use rounded-lg/rounded-2xl, shadow-sm/shadow-xl
- Interactive states use `hover:`, `focus:ring-` utilities
