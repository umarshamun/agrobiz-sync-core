import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js').catch(err => {
      console.error('SW registration failed:', err);
    });
  });
}

// Inject PWA metadata since index.html is protected
const head = document.head;

const manifestLink = document.createElement('link');
manifestLink.rel = 'manifest';
manifestLink.href = '/manifest.json';
head.appendChild(manifestLink);

const themeMeta = document.createElement('meta');
themeMeta.name = 'theme-color';
themeMeta.content = '#14532D';
head.appendChild(themeMeta);

const appleMobileWebAppCapable = document.createElement('meta');
appleMobileWebAppCapable.name = 'apple-mobile-web-app-capable';
appleMobileWebAppCapable.content = 'yes';
head.appendChild(appleMobileWebAppCapable);

const appleMobileWebAppStatus = document.createElement('meta');
appleMobileWebAppStatus.name = 'apple-mobile-web-app-status-bar-style';
appleMobileWebAppStatus.content = 'black-translucent';
head.appendChild(appleMobileWebAppStatus);

const appleMobileWebAppTitle = document.createElement('meta');
appleMobileWebAppTitle.name = 'apple-mobile-web-app-title';
appleMobileWebAppTitle.content = 'AgroBiz';
head.appendChild(appleMobileWebAppTitle);

// Update Title
document.title = 'AGROBIZ NIGERIA';

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
