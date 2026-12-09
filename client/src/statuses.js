// value — те, що зберігається в БД і ходить в API (англійською, як у завданні)
// label — те, що бачить користувач в інтерфейсі
export const STATUSES = [
  { value: 'todo', label: 'До виконання' },
  { value: 'in progress', label: 'В процесі' },
  { value: 'done', label: 'Виконано' },
];

export const statusLabel = (value) =>
  STATUSES.find((s) => s.value === value)?.label ?? value;
