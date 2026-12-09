import { useEffect, useRef, useState } from 'react';
import { STATUSES, statusLabel } from '../statuses';

export default function TaskItem({ task, onStatus, onEdit, onDelete }) {
  const [pulse, setPulse] = useState(false);
  const prevStatus = useRef(task.status); // який статус був минулого разу

  // Коли статус змінився — на 700 мс вмикаємо клас pulse (CSS-анімація)
  useEffect(() => {
    if (prevStatus.current === task.status) return; // перший рендер — без анімації
    prevStatus.current = task.status;
    setPulse(true);
    const timer = setTimeout(() => setPulse(false), 700);
    return () => clearTimeout(timer);
  }, [task.status]);

  return (
    <li className={`task ${task.status.replace(' ', '-')} ${pulse ? 'pulse' : ''}`}>
      <div className="task-main">
        <div className="task-title">
          <strong>{task.title}</strong>
          <span className="badge">{statusLabel(task.status)}</span>
        </div>
        {task.description && <p className="muted">{task.description}</p>}
      </div>
      <div className="row">
        <select value={task.status} onChange={(e) => onStatus(e.target.value)}>
          {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <button className="secondary" onClick={onEdit}>Редагувати</button>
        <button className="danger" onClick={onDelete}>Видалити</button>
      </div>
    </li>
  );
}
