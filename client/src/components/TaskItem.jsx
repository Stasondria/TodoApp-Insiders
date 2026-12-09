export default function TaskItem({ task, onStatus, onEdit, onDelete }) {
  return (
    <li className={`task ${task.status.replace(' ', '-')}`}>
      <div>
        <strong>{task.title}</strong>
        {task.description && <p className="muted">{task.description}</p>}
      </div>
      <div className="row">
        <select value={task.status} onChange={(e) => onStatus(e.target.value)}>
          <option value="todo">todo</option>
          <option value="in progress">in progress</option>
          <option value="done">done</option>
        </select>
        <button className="secondary" onClick={onEdit}>Редагувати</button>
        <button className="danger" onClick={onDelete}>Видалити</button>
      </div>
    </li>
  );
}
