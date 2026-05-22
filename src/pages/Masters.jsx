import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMasters } from '../hooks/useMasters';

function Masters() {
  // ПОЛУЧАЕМ ДАННЫЕ И ФУНКЦИИ ИЗ КОНТЕКСТА 
  const { masters, addMaster, updateMaster, deleteMaster } = useMasters();
  
  //  СОСТОЯНИЯ КОМПОНЕНТА 
  const [showAddForm, setShowAddForm] = useState(false);     // показывать форму добавления
  const [editingMaster, setEditingMaster] = useState(null);   // мастер в режиме редактирования
  const [showDeleteModal, setShowDeleteModal] = useState(null); // модальное окно удаления
  const [successMessage, setSuccessMessage] = useState('');    // сообщение об успехе
  const [errorMessage, setErrorMessage] = useState('');        // сообщение об ошибке
  const navigate = useNavigate();

  //  ДАННЫЕ ДЛЯ НОВОГО МАСТЕРА (ФОРМА) 
  const [newMaster, setNewMaster] = useState({
    name: '',
    phone: '',
    ratePercent: 40,
    status: 'Нет на смене',
    startTime: '—',
    endTime: '—',
    servicesCount: 0,
    revenue: 0
  });

  //  ДОБАВЛЕНИЕ МАСТЕРА 
  const handleAddMaster = (e) => {
    e.preventDefault();
    
    // Проверка: имя обязательно
    if (!newMaster.name) {
      setErrorMessage('Введите имя мастера');
      return;
    }
    
    // Вызываем функцию добавления из контекста
    addMaster(newMaster);
    
    // Сбрасываем форму и закрываем её
    setNewMaster({ name: '', phone: '', ratePercent: 40, status: 'Нет на смене', startTime: '—', endTime: '—', servicesCount: 0, revenue: 0 });
    setShowAddForm(false);
    
    // Показываем сообщение об успехе
    setSuccessMessage(`Мастер ${newMaster.name} добавлен!`);
    
  };

  //  УДАЛЕНИЕ МАСТЕРА 
  const handleDeleteMaster = (masterId) => {
    const master = masters.find(m => m.id === masterId);
    
    // Проверка: нельзя удалить мастера, у которого есть услуги
    if (master.servicesCount > 0) {
      setErrorMessage(`Нельзя удалить мастера ${master.name}, у него есть услуги (${master.servicesCount})`);
      
      setShowDeleteModal(null);
      return;
    }
    
    // Вызываем функцию удаления из контекста
    deleteMaster(masterId);
    setSuccessMessage(`Мастер удалён`);
    
    setShowDeleteModal(null);
  };

  //  РЕДАКТИРОВАНИЕ МАСТЕРА 
  const startEdit = (master) => {
    // Создаём копию мастера для редактирования
    setEditingMaster({ ...master });
  };

  const saveEdit = (e) => {
    e.preventDefault();
    // Сохраняем изменения через контекст
    updateMaster(editingMaster.id, editingMaster);
    setEditingMaster(null);
    setSuccessMessage(`Данные мастера ${editingMaster.name} обновлены!`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // ВЫХОД 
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
          <button onClick={() => navigate('/services')} className="nav-btn">Услуги</button>
          <button onClick={() => navigate('/masters')} className="nav-btn active">Мастера</button>
          <button onClick={handleLogout} className="nav-btn logout-btn">Выход</button>
        </div>
      </header>

      <main className="main-content">
        <div style={{ width: '100%' }}>
          <div className="date-card">
            <h2>Управление мастерами</h2>
          </div>

          {successMessage && <div className="success-message">{successMessage}</div>}
          {errorMessage && <div className="error-message">{errorMessage}</div>}

          <div style={{ textAlign: 'right', marginBottom: '20px' }}>
            <button className="btn-add" onClick={() => setShowAddForm(!showAddForm)}>
              {showAddForm ? 'Отмена' : '+ Добавить мастера'}
            </button>
          </div>

          {showAddForm && (
            <div className="form-card">
              <h3>Новый мастер</h3>
              <form onSubmit={handleAddMaster}>
                <div className="form-row">
                  <div className="form-group">
                    <label>ФИО мастера *</label>
                    <input type="text" value={newMaster.name} onChange={(e) => setNewMaster({...newMaster, name: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>Телефон</label>
                    <input type="text" value={newMaster.phone} onChange={(e) => setNewMaster({...newMaster, phone: e.target.value})} placeholder="+7 999 123 45 67" />
                  </div>
                  <div className="form-group">
                    <label>Процент от выручки (%)</label>
                    <input type="number" value={newMaster.ratePercent} onChange={(e) => setNewMaster({...newMaster, ratePercent: parseInt(e.target.value)})} min="0" max="100" />
                  </div>
                </div>
                <button type="submit" className="btn-submit">Сохранить</button>
              </form>
            </div>
          )}

          {editingMaster && (
            <div className="form-card">
              <h3>Редактирование мастера</h3>
              <form onSubmit={saveEdit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>ФИО мастера</label>
                    <input type="text" value={editingMaster.name} onChange={(e) => setEditingMaster({...editingMaster, name: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>Телефон</label>
                    <input type="text" value={editingMaster.phone} onChange={(e) => setEditingMaster({...editingMaster, phone: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Процент от выручки (%)</label>
                    <input type="number" value={editingMaster.ratePercent} onChange={(e) => setEditingMaster({...editingMaster, ratePercent: parseInt(e.target.value)})} min="0" max="100" />
                  </div>
                </div>
                <button type="submit" className="btn-submit">Сохранить изменения</button>
                <button type="button" className="btn-cancel" onClick={() => setEditingMaster(null)}>Отмена</button>
              </form>
            </div>
          )}

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>ФИО</th><th>Телефон</th><th>Процент</th><th>Статус</th><th>Услуг</th><th>Выручка</th><th>Действия</th>
                </tr>
              </thead>
              <tbody>
                {masters.map(master => (
                  <tr key={master.id}>
                    <td>{master.id}</td>
                    <td><strong>{master.name}</strong></td>
                    <td>{master.phone || '—'}</td>
                    <td>{master.ratePercent}%</td>
                    <td className={master.status === 'На смене' ? 'status-on' : master.status === 'Смена завершена' ? 'status-completed' : 'status-off'}>
                      {master.status}
                    </td>
                    <td>{master.servicesCount}</td>
                    <td className="revenue">{master.revenue.toLocaleString()} ₽</td>
                    <td>
                      <button className="btn-edit" onClick={() => startEdit(master)}> Редактировать</button>
                      <button className="btn-delete" onClick={() => setShowDeleteModal(master)}> Удалить</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button className="action-btn" onClick={() => navigate('/')}>← Вернуться на главную</button>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p> 2026 BeautyStudio</p>
      </footer>

      {showDeleteModal && (
        <div className="modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <h3>Подтверждение удаления</h3>
            <p>Вы уверены, что хотите удалить мастера <strong>{showDeleteModal.name}</strong>?</p>
            <div className="modal-actions">
              <button className="btn-modal yes" onClick={() => handleDeleteMaster(showDeleteModal.id)}>Да, удалить</button>
              <button className="btn-modal no" onClick={() => setShowDeleteModal(null)}>Отмена</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Masters;