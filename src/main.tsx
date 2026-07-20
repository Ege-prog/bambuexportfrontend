import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

const isAdmin = window.location.pathname.startsWith('/admin');

if (isAdmin) {
  import('./components/admin/AdminApp').then(({ default: AdminApp }) => {
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <AdminApp />
      </StrictMode>,
    );
  });
} else {
  import('./App').then(({ default: App }) => {
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });
}
