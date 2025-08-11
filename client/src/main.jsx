// client/src/index.jsx or client/src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';  // Import from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';

// Create the root for React 18+
// Instead of `ReactDOM.render()`, use `createRoot`:
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the app inside the root
root.render(
  <Router>  {/* Wrap your entire app with BrowserRouter */}
    <App />
  </Router>
);
