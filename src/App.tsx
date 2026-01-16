import { useEffect } from 'react';
import { useTodoStore } from './store/todoStore';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';

function App() {
  const todos = useTodoStore((state) => state.todos);
  const loadTodos = useTodoStore((state) => state.loadTodos);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">待办事项清单</h1>
          <p className="text-gray-600">
            已完成 {completedCount} / {totalCount} 项任务
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          <TodoForm />
          <TodoList />
        </div>

        {totalCount > 0 && (
          <div className="mt-4 text-center text-sm text-gray-500">
            <button
              onClick={() => {
                if (confirm('确定要清除所有已完成的任务吗？')) {
                  const { deleteTodo } = useTodoStore.getState();
                  todos.filter((t) => t.completed).forEach((t) => deleteTodo(t.id));
                }
              }}
              className="text-blue-500 hover:text-blue-700 underline"
            >
              清除已完成任务
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
