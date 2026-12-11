/// <reference types="vite/client" />

// Variables de entorno de Vite usadas por la app.
// VITE_API_URL: URL del backend (ej. https://mi-backend.onrender.com/productos).
// Si no se define, se usa http://localhost:3000/productos (desarrollo local).
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
