# Proyect Rafaelina

Proyecto combinado de desarrollo web. Reúne un backend, un frontend y una
página PHP independiente.

## Estructura

- **backend/** — API REST con **NestJS** (estructura por capas) conectada a
  **PostgreSQL (Neon)**. CRUD de productos (GET/POST/PUT/PATCH/DELETE).
- **frontend/** — Aplicación **React + Vite + TypeScript**: hero multimedia,
  búsqueda reactiva, formulario validado y catálogo en vivo que consume el backend.
- **index.php** — Formulario de contactos en **PHP** conectado a una base
  **PostgreSQL (filess.io)**. Crea el esquema y la tabla si no existen.

## Cómo correrlo

### Backend (NestJS)
```bash
cd backend
npm install
npm run start:dev      # http://localhost:3000/productos
```
Requiere un archivo `backend/.env` con `DATABASE_URL` (no incluido en el repo).

### Frontend (React)
```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```

### index.php (PHP)
Requiere PHP con la extensión `pdo_pgsql` activada.
```bash
php -S localhost:8000
```

## Notas
- `node_modules/`, `dist/` y los archivos `.env` están excluidos del repositorio.
