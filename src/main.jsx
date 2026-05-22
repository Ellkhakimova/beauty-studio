import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { MastersProvider } from './context/MastersProvider';
import './App.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MastersProvider>
      <App />
    </MastersProvider>
  </React.StrictMode>
);