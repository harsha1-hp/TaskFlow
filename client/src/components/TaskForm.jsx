import { useState } from 'react';

const empty = { title: '', description: '', priority: 'medium', dueDate: '' };

export default function TaskForm({ onAdd }) {
  const [task, setTask] = useState(empty);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!task.title.trim()) return;
    await onAdd({ ...task, dueDate: task.dueDate || undefined });
    setTask(empty);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input placeholder="Task title" value={task.title}
        onChange={(e) => setTask({ ...task, title: e.target.value })} required />
      <input placeholder="Description (optional)" value={task.description}
        onChange={(e) => setTask({ ...task, description: e.target.value })} />
      <select value={task.priority} onChange={(e) => setTask({ ...task, priority: e.target.value })}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input type="date" value={task.dueDate}
        onChange={(e) => setTask({ ...task, dueDate: e.target.value })} />
      <button type="submit">Add task</button>
    </form>
  );
}
