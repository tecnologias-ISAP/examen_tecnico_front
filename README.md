# Examen Técnico — Frontend (Next.js)

Login mínimo contra el backend de Django (JWT). Tras autenticar, redirige a
`/welcome`, que muestra "Bienvenido, {usuario}".

## Setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

La app corre en `http://localhost:3000`. Asegúrate de tener el backend
corriendo en `http://localhost:8000` (ver `examen_tecnico_back`).

## Páginas existentes

- `/login` — formulario de usuario/contraseña.
- `/welcome` — protegida en cliente; redirige a `/login` si no hay sesión.
- `/` — redirige a `/welcome` o `/login` según haya token guardado.

La sesión se guarda en `localStorage` (`access_token` / `refresh_token`,
ver `lib/auth.ts`). Las llamadas a la API están en `lib/api.ts`.

## Objetivo del examen

En `/login` ya existe un link "¿Olvidaste tu contraseña?" que apunta a
`/forgot-password`, página que **no existe todavía**. Como parte del
examen hay que implementar, desde cero, el flujo de recuperación de
contraseña por correo:

1. `app/forgot-password/page.tsx` — formulario para capturar el email y
   solicitar el reseteo al backend.
2. `app/reset-password/[uid]/[token]/page.tsx` (o la ruta que se prefiera,
   coordinada con el backend) — formulario para capturar la nueva
   contraseña y confirmarla contra el backend usando el uid/token del link
   recibido por correo.
3. Manejo de estados de éxito/error (token inválido o expirado, contraseña
   actualizada correctamente, etc.).

Debe integrarse con los endpoints que se implementen en
`examen_tecnico_back` (ver su README para el detalle del backend).
