import { create } from 'zustand';
import { storage } from '../utils/storage';
import type { Todo } from '../types/todo';

interface TodoState {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;
  loadTodos: () => void;
}

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],

  addTodo: (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    set((state) => {
      const newTodos = [...state.todos, newTodo];
      storage.set(newTodos);
      return { todos: newTodos };
    });
  },

  toggleTodo: (id: string) => {
    set((state) => {
      const newTodos = state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
      storage.set(newTodos);
      return { todos: newTodos };
    });
  },

  deleteTodo: (id: string) => {
    set((state) => {
      const newTodos = state.todos.filter((todo) => todo.id !== id);
      storage.set(newTodos);
      return { todos: newTodos };
    });
  },

  editTodo: (id: string, text: string) => {
    set((state) => {
      const newTodos = state.todos.map((todo) =>
        todo.id === id ? { ...todo, text } : todo
      );
      storage.set(newTodos);
      return { todos: newTodos };
    });
  },

  loadTodos: () => {
    const todos = storage.get<Todo[]>([]);
    set({ todos });
  },
}));
