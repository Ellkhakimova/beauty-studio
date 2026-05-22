import { useNavigate } from 'react-router-dom';
import { useMasters } from '../hooks/useMasters';

function Shifts() {
  const { masters, updateMaster } = useMasters();
  const navigate = useNavigate();

  const startShift = (masterId) => {
    updateMaster(masterId, {
      status: 'На смене',
      startTime: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
      endTime: '—'
    });
  };

  const endShift = (masterId) => {
    updateMaster(masterId, {
      status: 'Смена завершена',
      endTime: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuth');
    navigate('/login');
  };

  return (
    <>
      <header className="header">
        <h1>Beauty Studio</h1>
        <div>
          <button onClick={() => navigate('/')} className="nav-btn">Главная</button>
          <button onClick={() => navigate('/shifts')} className="nav-btn active">Смены</button>
          <button onClick={() => navigate('/services')} className="nav-btn">Услуги</button>
          <button onClick={() => navigate('/masters')} className="nav-btn">Мастера</button>
          <button onClick={handleLogout} className="nav-btn logout-btn">Выход</button>
        </div>
      </header>

      <main className="main-content">
        <div className="date-card">
          <h2>Управление сменами</h2>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Мастер</th>
                <th>Статус</th>
                <th>Приход</th>
                <th>Уход</th>
                <th>Действие</th>
              </tr>
            </thead>
            <tbody>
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
                  <td>
                    {master.status === 'На смене' ? (
                      <button 
                        className="action-btn" 
                        style={{ background: '#dc3545', padding: '8px 20px', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer' }} 
                        onClick={() => endShift(master.id)}
                      >
                        Завершить смену
                      </button>
                    ) : (
                      <button 
                        className="action-btn btn-arrival" 
                        style={{ background: '#28a745', padding: '8px 20px', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer' }} 
                        onClick={() => startShift(master.id)}
                      >
                        Начать смену
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button className="action-btn" onClick={() => navigate('/')}>← Вернуться на главную</button>
        </div>
      </main>

      <footer className="footer">
        <p> 2026 BeautyStudio</p>
      </footer>
    </>
  );
}

export default Shifts;