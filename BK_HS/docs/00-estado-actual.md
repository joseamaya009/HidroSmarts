# Estado actual del backend

El backend inicial ya cuenta con una base ejecutable usando Node.js, Express y PostgreSQL.

## Implementado

- `GET /` y `GET /health`.
- `POST /api/v1/auth/register`.
- `POST /api/v1/auth/login`.
- `POST /api/v1/homes`.
- `GET /api/v1/homes`.
- Pool PostgreSQL y transacciones con `app.user_id` para respetar RLS.
- JWT para el primer flujo de sesión.

## Pendiente

Refresh/logout persistidos, usuarios, dispositivos, consumo, MQTT, alertas, reportes, jobs y actuadores.

## Ejecución local

```powershell
Copy-Item .env.example .env
# Editar .env con la contraseña de hidro_smart_app y un JWT_SECRET seguro.
npm install
npm run check
npm start
```

La base de datos debe estar levantada desde `../BD_HS` y publicada en `localhost:5433`.

No se ejecutan migraciones desde el arranque del backend; las migraciones pertenecen a `BD_HS`.
