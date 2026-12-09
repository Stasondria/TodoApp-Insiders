import { useState } from 'react';
import { STATUSES } from '../statuses';

// Одна форма і для створення, і для редагування (якщо передано initial)
export default function TaskForm({ initial, onSubmit, onCancel, error }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [status, setStatus] = useState(initial?.status || 'todo');
  const [titleError, setTitleError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setTitleError('Введіть назву завдання');
      return;
    }
    onSubmit({ id: initial?.id, title, description, status });
    if (!initial) { setTitle(''); setDescription(''); setStatus('todo'); }
  };

  return (
    <form onSubmit={submit} className="task-form" noValidate>
      <div className="field">
        <input
          placeholder="Назва завдання"
          className={titleError ? 'invalid' : ''}
          value={title}
          onChange={(e) => { setTitle(e.target.value); setTitleError(''); }}
        />
        {titleError && <span className="field-error">{titleError}</span>}
      </div>
      <textarea
        placeholder="Опис (необовʼязково)"
        rows={2}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
      {error && <div className="alert">{error}</div>}
      <div className="row">
        <button type="submit">{initial ? 'Зберегти зміни' : 'Додати завдання'}</button>
        {initial && <button type="button" className="secondary" onClick={onCancel}>Скасувати</button>}
      </div>
    </form>
  );
}
