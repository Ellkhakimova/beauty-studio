import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMasters } from '../hooks/useMasters';

function Dashboard() {
  const { masters } = useMasters();
  const navigate = useNavigate();
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);

  // API запрос для погоды (Казань)
  useEffect(() => {
    const lat = 55.796127;
    const lon = 49.106405;
    
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=Europe/Moscow`)
      .then(res => res.json())
      .then(data => {
        if (data && data.current_weather) {
          const temp = Math.round(data.current_weather.temperature);
          setWeather({ temp });
        }
        setWeatherLoading(false);
      })
      .catch(() => {
        setWeatherLoading(false);
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuth');
    navigate('/login');
  };

  const today = new Date();
  const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const todayFormatted = `${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear()}`;

  return (
    <>
      <header className="header">
        <h1>Beauty Studio</h1>
        <div>
          <button onClick={() => navigate('/')} className="nav-btn active">Главная</button>
          <button onClick={() => navigate('/shifts')} className="nav-btn">Смены</button>
          <button onClick={() => navigate('/services')} className="nav-btn">Услуги</button>
          <button onClick={() => navigate('/masters')} className="nav-btn">Мастера</button>
          <button onClick={handleLogout} className="nav-btn logout-btn">Выход</button>
        </div>
      </header>

      <main className="main-content">
        <div className="date-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          <h2>{todayFormatted}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {weatherLoading ? (
              <span>Загрузка...</span>
            ) : weather ? (
              <>
                <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{weather.temp}°C</span>
                <span style={{ fontSize: '14px', opacity: 0.8 }}>Казань</span>
              </>
            ) : (
              <span>Нет данных</span>
            )}
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Мастер</th>
                <th>Статус</th>
                <th>Приход</th>
                <th>Уход</th>
                <th>Услуг за сегодня</th>
                <th>Выручка</th>
              </tr>
            </thead>
            <tbody>
              {/* Перебираем всех мастеров через .map() */}
              {masters.map(master => (
                <tr key={master.id}>
                  <td><strong>{master.name}</strong></td>
                  <td className={
                    master.status === 'На смене' ? 'status-on' :
                    master.status === 'Смена завершена' ? 'status-completed' : 'status-off'
                  }>
                    {master.status}
                  </td>
                  <td>{master.startTime}</td>
                  <td>{master.endTime}</td>
                  <td>{master.servicesCount}</td>
                  <td className="revenue">{master.revenue.toLocaleString()} ₽</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="action-buttons">
          <button className="action-btn btn-arrival" onClick={() => navigate('/shifts')}>
            Управление сменами
          </button>
          <button className="action-btn btn-service" onClick={() => navigate('/services')}>
            Добавить услугу
          </button>
        </div>
      </main>

      <footer className="footer">
        <p> 2026 BeautyStudio</p>
      </footer>
    </>
  );
}

export default Dashboard;