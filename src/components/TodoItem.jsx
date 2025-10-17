import React from 'react';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          style={{ cursor: 'pointer' }}
        />
        <span className={todo.completed ? 'completed' : ''} style={{ marginLeft: '10px' }}>
          {todo.text}
        </span>
      </div>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  );
}
