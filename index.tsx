
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

/**
 * SubKuch.pk - Professional React Entry Point
 * Restored to fix the application crash and re-enable modular component loading.
 */

const container = document.getElementById('root');

if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  console.error("Critical Error: Root element '#root' not found in DOM.");
}
