// src/studioData.js

export const initialMasters = [
  { id: 1, name: "Алина (Маникюр)", status: "На смене", startTime: "09:00", endTime: "—", servicesCount: 4, revenue: 5600, phone: "+7 (999) 111-22-33", ratePercent: 40 },
  { id: 2, name: "Игорь (Стрижки)", status: "На смене", startTime: "10:15", endTime: "—", servicesCount: 2, revenue: 3200, phone: "+7 (999) 444-55-66", ratePercent: 50 },
  { id: 3, name: "Елена (Косметолог)", status: "Нет на смене", startTime: "—", endTime: "—", servicesCount: 0, revenue: 0, phone: "+7 (999) 777-88-99", ratePercent: 45 },
  { id: 4, name: "Ольга (Массаж)", status: "Смена завершена", startTime: "09:00", endTime: "14:00", servicesCount: 3, revenue: 7500, phone: "+7 (999) 000-11-22", ratePercent: 40 },
  { id: 5, name: "Юля (Маникюр)", status: "На смене", startTime: "10:00", endTime: "—", servicesCount: 7, revenue: 10000, phone: "+7 (999) 111-22-44", ratePercent: 40 }
];

export const availableServices = [
  { id: 1, name: "Классический маникюр", price: 1200, category: "Ногти" },
  { id: 2, name: "Аппаратный педикюр", price: 2000, category: "Ногти" },
  { id: 3, name: "Мужская стрижка", price: 1000, category: "Волосы" },
  { id: 4, name: "Окрашивание волос", price: 4500, category: "Волосы" },
  { id: 5, name: "Чистка лица ультразвуковая", price: 2500, category: "Косметология" },
  { id: 6, name: "Массаж спины (45 мин)", price: 1800, category: "Массаж" }

];

export const users = [
  { id: 1, username: "admin", password: "admin123" },
  { id: 2, username: "master", password: "master123" }
];

export const initialServiceRecords = [
  { id: 1, masterId: 1, services: ["Классический маникюр"], totalPrice: 1200, createdAt: new Date().toISOString() },
  { id: 2, masterId: 2, services: ["Мужская стрижка"], totalPrice: 1000, createdAt: new Date().toISOString() },
  { id: 3, masterId: 4, services: ["Массаж спины (45 мин)"], totalPrice: 1800, createdAt: new Date().toISOString() }
];