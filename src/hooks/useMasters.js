// src/hooks/useMasters.js

// Импортируем хук useContext из React
// useContext — позволяет получить значение из контекста
import { useContext } from 'react';

// Импортируем сам контекст (создан в MastersContext.js)
import { MastersContext } from '../context/MastersContext';

// Создаём и экспортируем кастомный хук useMasters
export function useMasters() {
  // useContext(MastersContext) возвращает значение, переданное в Provider
  // Это значение содержит объект: { masters, setMasters, updateMaster, addMaster, deleteMaster }
  return useContext(MastersContext);
}