import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { availableServices } from '../studioData';
import { useMasters } from '../hooks/useMasters';

function ServicesLog() {
  const { masters, updateMaster } = useMasters();
  const [selectedMasterId, setSelectedMasterId] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  // Загружаем сохранённые услуги из localStorage при инициализации состояния
  const [serviceRecords, setServiceRecords] = useState(() => {
    const saved = localStorage.getItem('serviceRecords');
    return saved ? JSON.parse(saved) : [];
  });

  // Сохраняем услуги в localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem('serviceRecords', JSON.stringify(serviceRecords));
  }, [serviceRecords]);

  // Находим выбранного мастера по ID
  const selectedMaster = masters.find(m => m.id === parseInt(selectedMasterId));

  const handleAddService = (e) => {
    e.preventDefault();
    
    if (!selectedMasterId) {
      setErrorMessage('Выберите мастера');
      return;
    }
    if (!selectedService) {
      setErrorMessage('Выберите услугу');
      return;
    }

    const master = masters.find(m => m.id === parseInt(selectedMasterId));
    const service = availableServices.find(s => s.id === parseInt(selectedService));
    
    if (master.status !== 'На смене') {
      setErrorMessage('Этот мастер сейчас не на смене!');
      return;
    }

    const totalPrice = service.price;
    const servicesList = service.name;
    
    const newRecord = {
      id: Date.now(),
      masterId: master.id,
      masterName: master.name,
      servicesList,
      totalPrice,
      createdAt: new Date().toISOString()
    };

    // Обновляем список услуг
    const updatedRecords = [newRecord, ...serviceRecords];
    setServiceRecords(updatedRecords);
    
    setSuccessMessage(` Услуга добавлена! ${servicesList} | Стоимость: ${totalPrice.toLocaleString()} ₽`);
    setErrorMessage('');
    setSelectedService('');
    
    // Обновляем данные мастера (услуг за сегодня и выручку)
    updateMaster(master.id, {
      servicesCount: master.servicesCount + 1,
      revenue: master.revenue + totalPrice
    });
    
  };

  // Фильтруем услуги за сегодня
  const todayServices = serviceRecords.filter(r => {
    const today = new Date().toDateString();
    const recordDate = new Date(r.createdAt).toDateString();
    return recordDate === today;
  });

  const totalCount = todayServices.length;
  const totalSum = todayServices.reduce((sum, r) => sum + r.totalPrice, 0);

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
          <button onClick={() => navigate('/shifts')} className="nav-btn">Смены</button>
          <button onClick={() => navigate('/services')} className="nav-btn active">Услуги</button>
          <button onClick={() => navigate('/masters')} className="nav-btn">Мастера</button>
          <button onClick={handleLogout} className="nav-btn logout-btn">Выход</button>
        </div>
      </header>

      <main className="main-content">
        <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
          <div className="date-card">
            <h2>Добавление услуги</h2>
          </div>

          <div className="form-card">
            {successMessage && <div className="success-message">{successMessage}</div>}
            {errorMessage && <div className="error-message">{errorMessage}</div>}
            
            <form onSubmit={handleAddService}>
              <div className="form-group">
                <label>Выберите мастера</label>
                <select 
                  value={selectedMasterId} 
                  onChange={(e) => {
                    setSelectedMasterId(e.target.value);
                    setSelectedService('');
                    setErrorMessage('');
                  }}
                  required
                >
                  <option value="">Выберите мастера</option>
                  {masters.map(master => (
                    <option key={master.id} value={master.id}>{master.name}</option>
                  ))}
                </select>
              </div>

              {selectedMaster && (
                <div className="form-group">
                  <label>Статус мастера</label>
                  <div className={selectedMaster.status === 'На смене' ? 'status-on' : 'status-off'} style={{ padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
                    {selectedMaster.status}
                  </div>
                </div>
              )}

              {selectedMaster && selectedMaster.status !== 'На смене' && (
                <div className="error-message" style={{ marginBottom: '15px' }}>
                   Этот мастер сейчас не на смене. Сначала отметьте его приход на странице "Смены".
                </div>
              )}

              <div className="form-group">
                <label>Выберите услугу</label>
                <select 
                  value={selectedService} 
                  onChange={(e) => setSelectedService(e.target.value)}
                  disabled={!selectedMasterId || (selectedMaster && selectedMaster.status !== 'На смене')}
                  required
                >
                  <option value="">Выберите услугу </option>
                  {availableServices.map(service => (
                    <option key={service.id} value={service.id}>{service.name} ({service.price.toLocaleString()} ₽)</option>
                  ))}
                </select>
              </div>

              <button 
                type="submit" 
                className="submit-btn" 
                disabled={!selectedMasterId || !selectedService || (selectedMaster && selectedMaster.status !== 'На смене')}
              >
                Добавить услугу
              </button>
            </form>
          </div>

          <div className="services-card">
            <h3>
              Услуги за сегодня
              <span className="totals">Всего: {totalCount} | Сумма: {totalSum.toLocaleString()} ₽</span>
            </h3>
            
            {todayServices.length > 0 ? (
              <table className="services-table">
                <thead>
                  <tr>
                    <th>Время</th>
                    <th>Мастер</th>
                    <th>Услуга</th>
                    <th>Стоимость</th>
                  </tr>
                </thead>
                <tbody>
                  {todayServices.map(record => (
                    <tr key={record.id}>
                      <td>{new Date(record.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</td>
                      <td>{record.masterName}</td>
                      <td>{record.servicesList}</td>
                      <td className="price-cell">{record.totalPrice.toLocaleString()} ₽</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-message">За сегодня нет услуг</div>
            )}
          </div>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button className="action-btn" onClick={() => navigate('/')}>← Вернуться на главную</button>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>2026 BeautyStudio</p>
      </footer>
    </>
  );
}

export default ServicesLog;