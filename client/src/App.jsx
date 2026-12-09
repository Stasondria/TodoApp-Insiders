import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import AuthPage from './pages/AuthPage';
import Tasks from './pages/Tasks';
import ThemeToggle from './ThemeToggle';

// Приватний маршрут: без токена відправляє на сторінку входу
function Private({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { token } = useAuth();
  return (
    <>
      <ThemeToggle />
      <Routes>
        <Route path="/login" element={token ? <Navigate to="/" /> : <AuthPage mode="login" />} />
        <Route path="/register" element={token ? <Navigate to="/" /> : <AuthPage mode="register" />} />
        <Route path="/" element={<Private><Tasks /></Private>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}
