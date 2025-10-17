import React from 'react';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import ThemeSwitcher from './components/ThemeSwitcher';
import { useTodoStore } from './stores/todoStore';

export default function App() {
  // Get resetTodos action from Zustand store
  const resetTodos = useTodoStore((state) => state.resetTodos);

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px' }}>
      {/* Header with theme switcher */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ flexGrow: 1 }}>Todo App</h2>
        <ThemeSwitcher />
      </div>

      {/* Add Todo Component */}
      <AddTodo />

      <hr style={{ margin: '20px 0' }} />

      {/* Todo List */}
      <TodoList />

      {/* Reset Todos Button */}
      <button
        onClick={resetTodos}
        style={{
          marginTop: '20px',
          padding: '10px 15px',
          backgroundColor: '#1e40af',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        Reset Todos
      </button>
    </div>
  );
}
