import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

import './styles/variables.css';
import './styles/global.css';
import './styles/topnav.css';
import './styles/calendar.css';
import './styles/task.css';
import './styles/basket.css';
import './styles/drawer.css';
import './styles/ingredients.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
