import React, { useState } from 'react';
import { useTodoStore } from '../stores/todoStore';

export default function AddTodo() {
  const addTodo = useTodoStore((state) => state.addTodo);
  const [text, setText] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText('');
  };

  return (
    <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px' }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a todo"
        style={{
          flex: 1,
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #ccc',
        }}
      />
      <button type="submit">Add</button>
    </form>
  );
}
