# TODO — Full-stack тестове завдання

Застосунок для керування завданнями: JWT-аутентифікація, CRUD завдань, фільтр за статусом.

**Стек:** React + Vite + React Query · Express.js + Sequelize · SQLite (або PostgreSQL)

## Запуск

### Бекенд
```bash
cd server
npm install
cp .env.example .env  
npm run dev              # http://localhost:4000
```
За замовчуванням використовується SQLite (файл `database.sqlite` створюється сам).
Для PostgreSQL вкажи `DATABASE_URL` у `.env`.

### Фронтенд
```bash
cd client
npm install
cp .env.example .env
npm run dev              # http://localhost:5173
```

## API
| Метод | Шлях | Опис |
| POST | `/api/auth/register` | Реєстрація, повертає JWT |
| POST | `/api/auth/login` | Вхід, повертає JWT |
| GET | `/api/tasks?status=todo` | Список завдань (фільтр опційний) |
| POST | `/api/tasks` | Створити завдання |
| PUT | `/api/tasks/:id` | Оновити завдання |
| DELETE | `/api/tasks/:id` | Видалити завдання |

Усі `/api/tasks` потребують заголовок `Authorization: Bearer <token>`.
