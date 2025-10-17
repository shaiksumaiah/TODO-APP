import { create } from 'zustand';

const defaultTodos = [
  { id: 1, text: 'Learn React basics', completed: false },
  { id: 2, text: 'Practice Zustand store', completed: false },
  { id: 3, text: 'Build Todo App', completed: false },
  { id: 4, text: 'Add dark/light theme switch', completed: false },
  { id: 5, text: 'Test and debug project', completed: false },
  { id: 6, text: 'Explore Tailwind styling', completed: false },
  { id: 7, text: 'Push project to GitHub', completed: false },
  { id: 8, text: 'Learn Context API', completed: false },
  { id: 9, text: 'Try Redux Toolkit', completed: false },
  { id: 10, text: 'Understand local storage', completed: false },
  { id: 11, text: 'Clean project structure', completed: false },
  { id: 12, text: 'Prepare README.md', completed: false },
  { id: 13, text: 'Share on LinkedIn', completed: false },
  { id: 14, text: 'Get feedback', completed: false },
  { id: 15, text: 'Celebrate small wins 🎉', completed: false },
];

export const useTodoStore = create((set) => ({
  todos: JSON.parse(localStorage.getItem('todos'))?.length
    ? JSON.parse(localStorage.getItem('todos'))
    : defaultTodos,

  addTodo: (text) =>
    set((state) => {
      const newTodos = [
        ...state.todos,
        { id: Date.now(), text, completed: false },
      ];
      localStorage.setItem('todos', JSON.stringify(newTodos));
      return { todos: newTodos };
    }),

  toggleTodo: (id) =>
    set((state) => {
      const newTodos = state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
      localStorage.setItem('todos', JSON.stringify(newTodos));
      return { todos: newTodos };
    }),

  deleteTodo: (id) =>
    set((state) => {
      const newTodos = state.todos.filter((todo) => todo.id !== id);
      localStorage.setItem('todos', JSON.stringify(newTodos));
      return { todos: newTodos };
    }),

  // ✅ Reset todos
  resetTodos: () =>
    set(() => {
      localStorage.setItem('todos', JSON.stringify(defaultTodos));
      return { todos: defaultTodos };
    }),
}));
