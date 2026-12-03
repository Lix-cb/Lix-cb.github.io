import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './estilos/fuentes.css';
import './estilos/base.css';
import App from './App';

const raiz = document.getElementById('raiz')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// En producción la página viene pre-renderizada (se ve aunque el JS tarde en llegar).
if (raiz.hasChildNodes()) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
