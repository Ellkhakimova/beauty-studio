import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123!') {
      localStorage.setItem('isAuth', 'true');
      navigate('/');
    } else {
      setError('Неверный логин или пароль');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'white', padding: '40px', borderRadius: '15px', width: '350px' }}>
        <h2 style={{ textAlign: 'center' }}>Beauty Studio</h2>
        {error && <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Логин" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: '100%', padding: '10px', margin: '10px 0' }} />
          <input type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '10px', margin: '10px 0' }} />
          <button type="submit" style={{ width: '100%', padding: '10px', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px' }}>Войти</button>
        </form>
      </div>
    </div>
  );
}

export default Login;