import React from 'react';
import ReactDOM from 'react-dom/client';
import '@/shared/config/i18n.js';
import App from './App.jsx';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
