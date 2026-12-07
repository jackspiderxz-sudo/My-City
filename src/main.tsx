import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register VitePWA service worker in production builds with automatic updates
if (import.meta.env.PROD) {
  registerSW({immediate: true});
}

createRoot(document.getElementById('root')!).render(<App />);
