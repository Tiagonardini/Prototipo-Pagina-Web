// ============================================================
// main.tsx — Punto de entrada de React
// ============================================================
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Estilos: primero Bootstrap con variables custom, luego globals
import './styles/custom-bootstrap.scss';
// Bootstrap Icons: importar CSS directamente para que Vite resuelva las rutas de las fuentes
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/globals.css';

import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('No se encontró el elemento root en el DOM');

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
