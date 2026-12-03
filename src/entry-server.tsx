import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

/** Se usa solo al compilar: genera el HTML inicial de la página. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
