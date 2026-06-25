import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

  const loader = document.getElementById("initial-loader");

  if (loader) {
    loader.remove();
  }
  
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  if (token) {
    localStorage.clear();

    localStorage.setItem("authToken", token);

    window.history.replaceState({}, document.title, "/");
  }

  createRoot(document.getElementById('root')!).render(
    <App />
  )