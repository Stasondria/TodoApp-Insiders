import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 6;

// Повертає об'єкт з помилками по полях. Порожній об'єкт = все гаразд
function validate(email, password, isLogin) {
  const errors = {};
  if (!email.trim()) errors.email = 'Введіть email';
  else if (!EMAIL_RE.test(email.trim())) errors.email = 'Невірний формат email, наприклад name@example.com';

  if (!password) errors.password = 'Введіть пароль';
  else if (!isLogin && password.length < MIN_PASSWORD) {
    errors.password = `Пароль закороткий: додайте ще ${MIN_PASSWORD - password.length} симв. (мінімум ${MIN_PASSWORD})`;
  }
  return errors;
}

// Одна сторінка для входу і реєстрації — відрізняються лише mode
export default function AuthPage({ mode }) {
  const { authenticate } = useAuth();
  const isLogin = mode === 'login';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});     // помилки полів (з клієнта)
  const [serverError, setServerError] = useState(''); // помилка від сервера
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const found = validate(email, password, isLogin);
    setErrors(found);
    if (Object.keys(found).length) return; // не відправляємо, поки є помилки

    setLoading(true);
    try {
      await authenticate(mode, email, password);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Коли користувач починає виправляти поле — прибираємо його помилку
  const change = (field, setter) => (e) => {
    setter(e.target.value);
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setServerError('');
  };

  return (
    <div className="card auth">
      <h1>{isLogin ? 'Вхід' : 'Реєстрація'}</h1>
      <p className="muted subtitle">
        {isLogin ? 'Увійдіть, щоб побачити свої завдання' : 'Створіть акаунт, щоб вести список завдань'}
      </p>

      {/* noValidate вимикає стандартні підказки браузера — показуємо власні українською */}
      <form onSubmit={onSubmit} noValidate>
        <div className="field">
          <input
            type="email"
            placeholder="Email"
            autoComplete="email"
            className={errors.email ? 'invalid' : ''}
            value={email}
            onChange={change('email', setEmail)}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="field">
          <input
            type="password"
            placeholder="Пароль"
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            className={errors.password ? 'invalid' : ''}
            value={password}
            onChange={change('password', setPassword)}
          />
          {errors.password
            ? <span className="field-error">{errors.password}</span>
            : !isLogin && <span className="hint">Мінімум {MIN_PASSWORD} символів</span>}
        </div>

        {serverError && <div className="alert">{serverError}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'Зачекайте...' : isLogin ? 'Увійти' : 'Зареєструватись'}
        </button>
      </form>

      <p className="switch">
        {isLogin
          ? <>Немає акаунта? <Link to="/register">Зареєструватись</Link></>
          : <>Вже є акаунт? <Link to="/login">Увійти</Link></>}
      </p>
    </div>
  );
}
