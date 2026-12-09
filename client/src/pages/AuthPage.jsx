import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

// Одна сторінка для входу і реєстрації — відрізняються лише mode
export default function AuthPage({ mode }) {
  const { authenticate } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const isLogin = mode === 'login';

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await authenticate(mode, email, password);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card auth">
      <h1>{isLogin ? 'Вхід' : 'Реєстрація'}</h1>
      <form onSubmit={onSubmit}>
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Пароль (мін. 6 символів)" value={password}
          onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        {error && <p className="error">{error}</p>}
        <button type="submit">{isLogin ? 'Увійти' : 'Зареєструватись'}</button>
      </form>
      <p>
        {isLogin ? <>Немає акаунта? <Link to="/register">Реєстрація</Link></>
                 : <>Вже є акаунт? <Link to="/login">Вхід</Link></>}
      </p>
    </div>
  );
}
