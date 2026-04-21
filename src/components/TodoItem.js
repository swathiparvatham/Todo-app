import React from 'react';

function TodoItem({ task, deleteTask, toggleCompleted }) {

  function handleChange() {
    toggleCompleted(task.id);
  }

  return (
    <div>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleChange}
      />

      <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
        {task.text}
      </span>

      <button onClick={() => deleteTask(task.id)}>
        X
      </button>
    </div>
  );
}

export default TodoItem;