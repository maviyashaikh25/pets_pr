import ReactDOM from "react-dom/client";
// React Router future flags (opt-in to v7 behavior if desired)
if (typeof window !== 'undefined') {
  window.__RR_FUTURE_FLAGS__ = {
    ...(window.__RR_FUTURE_FLAGS__ || {}),
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  };
}
import App from "./App.jsx";

// Disable Vite error overlay in development
if (import.meta.env.DEV) {
  const style = document.createElement('style');
  style.textContent = `
    body > iframe {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <App />
);
