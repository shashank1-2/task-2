import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.js';
import './index.css';

// Find the root DOM element where your app will be mounted
const rootElement = document.getElementById('root');

// Create a root for the DOM element
const root = ReactDOM.createRoot(rootElement);

// Use the root to render your application
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);