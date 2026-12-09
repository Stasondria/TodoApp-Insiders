const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

// Єдина функція для всіх запитів: додає токен і кидає помилку з повідомленням сервера
export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(API + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Помилка запиту');
  return data;
}
