export default function TaskItem({ task, onUpdate, onDelete }) {
  return (
    <div className={`task ${task.status}`}>
      <div>
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <small>
          <span className={`badge ${task.priority}`}>{task.priority}</span>
          {task.dueDate && ` · Due ${new Date(task.dueDate).toLocaleDateString()}`}
        </small>
      </div>
      <div className="actions">
        <select value={task.status} onChange={(e) => onUpdate(task._id, { status: e.target.value })}>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button className="danger" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
}
