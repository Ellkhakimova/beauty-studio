// Импортируем компоненты для маршрутизации
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// Глобальные стили
import './App.css';

import Login from './pages/Login';        
import Dashboard from './pages/Dashboard'; 
import Shifts from './pages/Shifts';    
import ServicesLog from './pages/ServicesLog'; 
import Masters from './pages/Masters';   

// Главный компонент приложения
function App() {
  // Проверяем, авторизован ли пользователь
  const isAuth = localStorage.getItem('isAuth') === 'true';

  return (
    <BrowserRouter>
      {/* Routes — контейнер для всех маршрутов */}
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route  path="/" element={isAuth ? <Dashboard /> : <Navigate to="/login" />}  />
       
        <Route  path="/shifts"  element={isAuth ? <Shifts /> : <Navigate to="/login" />}  />

        <Route path="/services" element={isAuth ? <ServicesLog /> : <Navigate to="/login" />}  />
      
        <Route path="/masters" element={isAuth ? <Masters /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

// Экспортируем компонент для использования в main.jsx
export default App;