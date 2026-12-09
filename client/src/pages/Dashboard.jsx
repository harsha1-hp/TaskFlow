import { useEffect, useState, useCallback } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '' });

  const loadTasks = useCallback(async () => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
    const { data } = await api.get('/tasks', { params });
    setTasks(data);
  }, [filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const addTask = async (task) => {
    await api.post('/tasks', task);
    loadTasks();
  };

  const updateTask = async (id, changes) => {
    await api.put(`/tasks/${id}`, changes);
    loadTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    loadTasks();
  };

  return (
    <div className="container">
      <header>
        <h1>TaskFlow</h1>
        <div>
          <span>Hi, {user.name}</span>
          <button className="secondary" onClick={logout}>Log out</button>
        </div>
      </header>

      <TaskForm onAdd={addTask} />

      <div className="filters">
        <input placeholder="Search tasks..." value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All statuses</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>
          <option value="">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {tasks.length === 0 ? (
        <p className="empty">No tasks yet. Add one above.</p>
      ) : (
        tasks.map((t) => (
          <TaskItem key={t._id} task={t} onUpdate={updateTask} onDelete={deleteTask} />
        ))
      )}
    </div>
  );
}
