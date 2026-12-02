import './styles.css';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { setupServiceWorker } from './sw';
import { Capacitor } from '@capacitor/core';
import { setPillsFeature } from './calc';

// Pastillas apagadas en Android (requisito de Google Play para apps médicas). VITE_PILLS=0 las apaga también en las capturas.
setPillsFeature(Capacitor.getPlatform() !== 'android' && import.meta.env.VITE_PILLS !== '0');

async function start() {
  // Compilación para capturas: carga datos inventados antes de abrir la app
  if (import.meta.env.VITE_DEMO === '1') { const { seedDemo } = await import('./demo'); await seedDemo(); }
  createRoot(document.getElementById('root')!).render(<App />);
}
start();
setupServiceWorker();
