import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api';
import { useAuth } from '../AuthContext';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

export default function Tasks() {
  const { logout } = useAuth();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState(''); // '' = усі
  const [editing, setEditing] = useState(null); // завдання, яке редагуємо

  // Ключ містить filter — при зміні фільтра React Query сам робить новий запит
  const { data: tasks = [], isLoading, error } = useQuery({
    queryKey: ['tasks', filter],
    queryFn: () => api(`/tasks${filter ? `?status=${encodeURIComponent(filter)}` : ''}`),
  });

  // Після будь-якої зміни скидаємо кеш списку — він перезавантажиться
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['tasks'] });

  const save = useMutation({
    mutationFn: (task) =>
      task.id
        ? api(`/tasks/${task.id}`, { method: 'PUT', body: task })
        : api('/tasks', { method: 'POST', body: task }),
    onSuccess: () => { setEditing(null); refresh(); },
  });

  const remove = useMutation({
    mutationFn: (id) => api(`/tasks/${id}`, { method: 'DELETE' }),
    onSuccess: refresh,
  });

  return (
    <div className="card">
      <header>
        <h1>Мої завдання</h1>
        <button className="link" onClick={logout}>Вийти</button>
      </header>

      <TaskForm
        key={editing?.id ?? 'new'} // новий екземпляр форми при зміні завдання
        initial={editing}
        onSubmit={(task) => save.mutate(task)}
        onCancel={() => setEditing(null)}
        error={save.error?.message}
      />

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">Усі статуси</option>
        <option value="todo">todo</option>
        <option value="in progress">in progress</option>
        <option value="done">done</option>
      </select>

      {isLoading && <p>Завантаження...</p>}
      {error && <p className="error">{error.message}</p>}
      {!isLoading && tasks.length === 0 && <p className="muted">Завдань немає</p>}

      <ul>
        {tasks.map((t) => (
          <TaskItem key={t.id} task={t}
            onStatus={(status) => save.mutate({ id: t.id, status })}
            onEdit={() => setEditing(t)}
            onDelete={() => remove.mutate(t.id)} />
        ))}
      </ul>
    </div>
  );
}
