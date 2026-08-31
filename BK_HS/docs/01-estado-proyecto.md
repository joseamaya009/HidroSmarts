# Estado general del proyecto Hidro Smart

**Fecha de actualización:** 30 de agosto de 2026  
**Estado:** Backend y base de datos avanzados en arquitectura base; integración local pendiente de ejecución.

Este documento resume qué se hizo, qué se cambió, qué está en progreso y qué falta por construir en `BK_HS` y `BD_HS`.

## Resumen actual

La solución está organizada como un monolito modular:

```text
Frontend
   |
   v
BK_HS - Node.js / Express
   |
   +-- Casos de uso y dominio
   +-- Repositorios PostgreSQL
   +-- JWT y autorización RBAC
   |
   v
BD_HS - PostgreSQL / Liquibase / RLS
```

El backend no accede directamente a la base de datos desde los controladores. Las operaciones pasan por DTOs, casos de uso, puertos de repositorio y adaptadores PostgreSQL.

## Backend: implementado

### Base de la aplicación

- Configuración por variables de entorno.
- Express con `helmet`, CORS y manejo centralizado de errores.
- Pool de PostgreSQL.
- Transacciones con `app.user_id` para que las políticas RLS identifiquen al usuario autenticado.
- Rutas `/`, `/health` y `/api/v1`.
- Dockerfile, `docker-compose.yml`, ejemplos de ambiente y script de inicio local.

### Autenticación

- Registro de usuario.
- Inicio de sesión.
- Hash de contraseñas con bcrypt.
- JWT para autenticación de las rutas.
- Registro y reinicio de intentos fallidos mediante repositorio.
- DTOs de entrada y salida.

### Hogares

- Crear hogar.
- Listar hogares del usuario autenticado.
- Consultar un hogar específico.
- Consultar miembros de un hogar.
- Agregar un miembro por correo.
- Cambiar el rol de un miembro.
- Retirar un miembro.
- Solicitar ingreso a un hogar.
- Consultar solicitudes de ingreso.
- Aprobar o rechazar solicitudes.

### Dispositivos y consumo

- Registrar dispositivos.
- Listar dispositivos asociados a los hogares del usuario.
- Consultar resumen de consumo por hogar y rango de fechas.
- Validación de fechas, UUIDs y datos de entrada.

## Rutas disponibles

| Método | Ruta | Propósito |
| --- | --- | --- |
| GET | `/` | Información básica del servicio |
| GET | `/health` | Estado del servicio y conexión |
| POST | `/api/v1/auth/register` | Registrar usuario |
| POST | `/api/v1/auth/login` | Iniciar sesión |
| POST | `/api/v1/homes` | Crear hogar |
| GET | `/api/v1/homes` | Listar hogares |
| GET | `/api/v1/homes/:homeId` | Consultar hogar |
| GET | `/api/v1/homes/:homeId/members` | Listar miembros |
| POST | `/api/v1/homes/:homeId/members` | Agregar miembro |
| PATCH | `/api/v1/homes/:homeId/members/:memberUserId/role` | Cambiar rol |
| DELETE | `/api/v1/homes/:homeId/members/:memberUserId` | Retirar miembro |
| POST | `/api/v1/homes/:homeId/membership-requests` | Solicitar ingreso |
| GET | `/api/v1/homes/:homeId/membership-requests` | Consultar solicitudes |
| PATCH | `/api/v1/homes/membership-requests/:requestId` | Aprobar o rechazar solicitud |
| POST | `/api/v1/devices` | Registrar dispositivo |
| GET | `/api/v1/devices` | Listar dispositivos |
| GET | `/api/v1/consumption/summary` | Consultar consumo |

## Base de datos: implementado o preparado

### Seguridad y autorización

- Roles técnicos de PostgreSQL: aplicación, ingestión y solo lectura.
- Roles funcionales: `Administrator`, `Support`, `HomeUser` y `Guest`.
- Roles dentro del hogar: `Owner`, `Member` y `Guest`.
- Permisos RBAC, entre ellos `homes.manage`, `devices.manage` y `consumption.read`.
- Funciones de seguridad para identificar al usuario actual.
- Políticas RLS para hogares, miembros, dispositivos, lecturas y consumo.
- Funciones `SECURITY DEFINER` para operaciones controladas de negocio.

### Nuevas funciones de hogares y miembros

- `home.fn_add_home_member`.
- `home.fn_change_home_member_role`.
- `home.fn_remove_home_member`.
- `home.fn_request_home_membership`.
- `home.fn_answer_home_membership_request`.
- Grants para `hidro_smart_app`.
- Rollbacks de Liquibase.
- Changelog actualizado con los nuevos changesets.

La base de datos continúa siendo la última barrera de seguridad. Aunque el backend valida permisos antes de ejecutar una operación, las funciones y políticas RLS vuelven a validar propietario, membresía y permisos.

## Patrones y buenas prácticas aplicados

- Arquitectura por capas y módulos.
- Separación entre dominio, aplicación, infraestructura y API.
- Programación orientada a objetos en entidades, casos de uso, repositorios y servicios.
- Patrón Repository mediante puertos y adaptadores.
- DTOs de entrada y DTOs de salida.
- Inyección de dependencias en controladores y casos de uso.
- Validaciones en el caso de uso, no en el repositorio.
- SQL parametrizado.
- Transacciones para operaciones que modifican datos.
- Manejo centralizado de errores HTTP.
- RLS y RBAC como defensa en profundidad.
- No se exponen directamente entidades internas en las respuestas HTTP.

## Trabajo en progreso

### 1. Integración local

Está preparado, pero todavía no ejecutado:

- Levantar PostgreSQL y Liquibase desde `BD_HS`.
- Aplicar los changesets nuevos.
- Configurar `.env` del backend.
- Instalar dependencias de Node.js.
- Ejecutar el backend contra la base real.
- Probar autenticación, hogares, miembros, dispositivos y consumo con usuarios reales.

### 2. Validación de compatibilidad BD-backend

Debe verificarse en la base ejecutándose:

- Que todos los nombres de funciones y columnas coincidan.
- Que los grants de las funciones nuevas estén aplicados.
- Que los roles semilla tengan los permisos esperados.
- Que `HomeUser` tenga `devices.manage` si debe registrar dispositivos.
- Que las políticas RLS permitan cada operación al rol correcto.

## Pendiente por hacer

### Prioridad alta

1. Ejecutar y validar migraciones Liquibase.
2. Probar el flujo completo de registro y login contra PostgreSQL.
3. Persistir tokens JWT, refresh tokens y sesiones.
4. Implementar logout y revocación de tokens.
5. Corregir o confirmar la asignación de `devices.manage` para `HomeUser`.
6. Agregar pruebas de integración HTTP y PostgreSQL.

### Prioridad media

1. Actualizar y consultar el perfil del usuario.
2. Administrar roles funcionales desde endpoints exclusivos de `Administrator`.
3. Administrar permisos y asignaciones de roles.
4. Configurar metas de ahorro y modo vacaciones.
5. Configurar reglas y umbrales de alertas.
6. Crear reportes y generación de archivos.
7. Implementar paginación, filtros y respuestas de error más uniformes.

### Prioridad posterior

1. Integración MQTT/TLS con ESP32.
2. Parser y validación de telemetría.
3. Event Bus para lecturas y alertas.
4. Notificaciones push, correo y SMS.
5. Jobs asíncronos con Redis/Bull.
6. Generación de PDF/Excel y almacenamiento en S3.
7. Observabilidad, auditoría y métricas.

## Pruebas actuales

Hay pruebas unitarias para:

- Entidades `Home` y `Device`.
- Casos de uso de hogares.
- Resumen de consumo.
- Autorización por permisos.
- Agregar miembros.
- Cambiar roles.
- Retirar miembros.
- Solicitudes de ingreso.

Las pruebas unitarias nuevas de miembros, solicitudes y permisos pasan correctamente. La ejecución estándar de `node --test` presentó en Windows un error de permisos al crear procesos (`spawn EPERM`); se validaron usando `--test-isolation=none`.

## Estado por componente

| Componente | Estado |
| --- | --- |
| Arquitectura backend | Implementada |
| Configuración local | Preparada |
| Autenticación básica | Implementada |
| JWT persistido y refresh | Pendiente |
| Hogares | Implementado |
| Miembros y roles del hogar | Implementado |
| Solicitudes de ingreso | Implementado y pendiente de validación con BD real |
| Dispositivos | Implementado y pendiente de validación con BD real |
| Consumo | Implementado y pendiente de validación con BD real |
| RBAC del backend | Implementado parcialmente |
| RLS de PostgreSQL | Preparado en BD_HS |
| MQTT y telemetría | Pendiente |
| Alertas y notificaciones | Pendiente |
| Reportes y trabajos asíncronos | Pendiente |
| Pruebas de integración | Pendiente |

## Próximo paso recomendado

El siguiente paso técnico es ejecutar la integración local de forma controlada: aplicar Liquibase, revisar los permisos semilla y probar el flujo completo de usuarios y hogares. Después se puede continuar con perfil de usuario y persistencia de sesiones.

Hasta este momento no se han levantado Docker ni PostgreSQL desde el backend; el código y las migraciones están preparados para esa etapa.
