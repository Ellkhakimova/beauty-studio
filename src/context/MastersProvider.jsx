// src/context/MastersProvider.jsx
// КОМПОНЕНТ-ПРОВАЙДЕР ДЛЯ ГЛОБАЛЬНЫХ ДАННЫХ О МАСТЕРАХ

// Импортируем хуки React
import { useState, useEffect } from 'react';
import { MastersContext } from './MastersContext';
import { initialMasters } from '../studioData';

// Создаём и экспортируем компонент-провайдер
// Он принимает children — все компоненты, которые будут обёрнуты в него
export function MastersProvider({ children }) {
  

  // Сначала пытаемся загрузить данные из localStorage
  // Если там ничего нет — берём initialMasters из studioData
  const [masters, setMasters] = useState(() => {
    const saved = localStorage.getItem('masters');
    return saved ? JSON.parse(saved) : initialMasters;
  });

  // СОХРАНЕНИЕ В LOCALSTORAGE
  // useEffect срабатывает каждый раз, когда masters меняется
  // Автоматически сохраняет актуальный список мастеров в localStorage
  useEffect(() => {
    localStorage.setItem('masters', JSON.stringify(masters));
  }, [masters]); // зависимость от masters — эффект запускается при каждом изменении

  //  ФУНКЦИЯ ОБНОВЛЕНИЯ МАСТЕРА
  // Принимает id мастера и объект с новыми данными
  // Проходит по всем мастерам, находит нужного и заменяет его поля
  const updateMaster = (masterId, updatedData) => {
    setMasters(prev => prev.map(m => 
      m.id === masterId ? { ...m, ...updatedData } : m
    ));
  };

  //  ФУНКЦИЯ ДОБАВЛЕНИЯ МАСТЕРА 
  // Принимает нового мастера (без id)
  // Вычисляет новый id: максимальный существующий + 1
  // Добавляет мастера в конец массива
  const addMaster = (newMaster) => {
    const newId = Math.max(...masters.map(m => m.id), 0) + 1;
    setMasters([...masters, { ...newMaster, id: newId }]);
  };

  //  ФУНКЦИЯ УДАЛЕНИЯ МАСТЕРА 
  // Принимает id мастера
  // Фильтрует массив, оставляя всех кроме удаляемого
  const deleteMaster = (masterId) => {
    setMasters(prev => prev.filter(m => m.id !== masterId));
  };

  // ВОЗВРАЩАЕМ ПРОВАЙДЕР
  // Оборачиваем children в Provider контекста
  // Передаём в value всё, что должно быть доступно в компонентах
  return (
    <MastersContext.Provider value={{ 
      masters,           // сам массив мастеров
      setMasters,        // функция для прямой замены 
      updateMaster,      // функция обновления конкретного мастера
      addMaster,         // функция добавления нового мастера
      deleteMaster       // функция удаления мастера
    }}>
      {children}  {/* все дочерние компоненты (App и всё внутри) */}
    </MastersContext.Provider>
  );
}