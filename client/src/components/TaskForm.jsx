import { useState } from 'react';

// Одна форма і для створення, і для редагування (якщо передано initial)
export default function TaskForm({ initial, onSubmit, onCancel, error }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [status, setStatus] = useState(initial?.status || 'todo');

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ id: initial?.id, title, description, status });
    if (!initial) { setTitle(''); setDescription(''); setStatus('todo'); }
  };

  return (
    <form onSubmit={submit} className="task-form">
      <input placeholder="Назва" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea placeholder="Опис" value={description} onChange={(e) => setDescription(e.target.value)} />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="todo">todo</option>
        <option value="in progress">in progress</option>
        <option value="done">done</option>
      </select>
      {error && <p className="error">{error}</p>}
      <div className="row">
        <button type="submit">{initial ? 'Зберегти' : 'Додати'}</button>
        {initial && <button type="button" className="secondary" onClick={onCancel}>Скасувати</button>}
      </div>
    </form>
  );
}
