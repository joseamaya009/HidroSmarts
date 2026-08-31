# Endpoints de la API — Hidro Smart

## 1. Introducción

La API REST de Hidro Smart será utilizada para la comunicación entre el frontend, el backend y los diferentes módulos del sistema.

Todos los endpoints estarán versionados mediante:

```text
/api/v1
```

Ejemplo:

```text
/api/v1/auth/login
```

La API estará organizada por módulos funcionales.

---

# 2. Convenciones

## Métodos HTTP

| Método | Uso |
|---|---|
| GET | Consultar información |
| POST | Crear información o ejecutar una acción |
| PUT | Actualizar un recurso completo |
| PATCH | Actualizar parcialmente un recurso |
| DELETE | Eliminar o desactivar un recurso |

---

## Autenticación

Los endpoints protegidos utilizarán:

```text
Authorization: Bearer <access_token>
```

Los endpoints públicos serán principalmente los relacionados con:

- Registro.
- Inicio de sesión.
- Renovación de sesión.

---

# 3. Autenticación

Ruta base:

```text
/api/v1/auth
```

| Método | Endpoint | Descripción | Auth |
|---|---|---|---|
| POST | `/register` | Registrar usuario | No |
| POST | `/login` | Iniciar sesión | No |
| POST | `/refresh` | Renovar access token | No/Refresh Token |
| POST | `/logout` | Cerrar sesión | Sí |

### Ejemplo

```http
POST /api/v1/auth/login
```

Body:

```json
{
  "email": "usuario@example.com",
  "password": "********"
}
```

Caso de uso:

```text
LoginUser
```

---

# 4. Usuarios

Ruta base:

```text
/api/v1/users
```

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/me` | Obtener usuario autenticado |
| PUT | `/me` | Actualizar información del usuario |
| DELETE | `/me` | Solicitar eliminación/desactivación de cuenta |

### Obtener usuario actual

```http
GET /api/v1/users/me
```

Caso de uso:

```text
GetUser
```

### Actualizar usuario

```http
PUT /api/v1/users/me
```

Caso de uso:

```text
UpdateUser
```

### Eliminar cuenta

```http
DELETE /api/v1/users/me
```

Caso de uso:

```text
DeleteUser
```

La eliminación de la cuenta deberá respetar las reglas de seguridad e históricos definidas para la base de datos. La auditoría de la BD señala precisamente la necesidad de revisar soft delete, históricos y datos sensibles.

---

# 5. Hogares

Ruta base:

```text
/api/v1/homes
```

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/` | Crear hogar |
| GET | `/` | Obtener hogares del usuario |
| GET | `/:homeId` | Obtener información de un hogar |
| PUT | `/:homeId` | Actualizar hogar |
| GET | `/:homeId/members` | Consultar miembros |
| POST | `/:homeId/members` | Agregar/invitar miembro |
| DELETE | `/:homeId/members/:userId` | Retirar miembro |

### Crear hogar

```http
POST /api/v1/homes
```

Caso de uso:

```text
CreateHome
```

### Consultar hogar

```http
GET /api/v1/homes/:homeId
```

Caso de uso:

```text
GetHome
```

### Gestionar miembros

```http
GET /api/v1/homes/:homeId/members
```

y:

```http
POST /api/v1/homes/:homeId/members
```

Caso de uso:

```text
ManageMembers
```

El acceso deberá comprobar que el usuario pertenece al hogar y que tiene los permisos correspondientes.

---

# 6. Dispositivos IoT

Ruta base:

```text
/api/v1/devices
```

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/` | Registrar dispositivo |
| GET | `/` | Listar dispositivos |
| GET | `/:deviceId` | Consultar dispositivo |
| PUT | `/:deviceId` | Actualizar dispositivo |
| GET | `/:deviceId/status` | Consultar estado |
| PUT | `/:deviceId/config` | Configurar dispositivo |

### Registrar ESP32

```http
POST /api/v1/devices
```

Caso de uso:

```text
RegisterDevice
```

El dispositivo registrado representará el ESP32 utilizado por Hidro Smart.

---

## Estado del dispositivo

```http
GET /api/v1/devices/:deviceId/status
```

Caso de uso:

```text
GetDeviceStatus
```

La información del estado podrá provenir de los mensajes MQTT recibidos desde el dispositivo.

---

## Configuración

```http
PUT /api/v1/devices/:deviceId/config
```

Caso de uso:

```text
ConfigureDevice
```

---

# 7. Consumo

Ruta base:

```text
/api/v1/consumption
```

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/current` | Consultar consumo actual |
| GET | `/history` | Consultar historial |
| GET | `/summary` | Consultar resumen de consumo |

### Consumo actual

```http
GET /api/v1/consumption/current
```

Caso de uso:

```text
GetCurrentConsumption
```

### Historial

```http
GET /api/v1/consumption/history
```

Caso de uso:

```text
GetConsumptionHistory
```

Podrá utilizar parámetros de consulta, por ejemplo:

```text
?from=2026-08-01&to=2026-08-29
```

### Resumen

```http
GET /api/v1/consumption/summary
```

Caso de uso:

```text
GetConsumptionSummary
```

---

# 8. Recepción de lecturas IoT

Las lecturas provenientes del ESP32 no necesariamente entrarán mediante un endpoint HTTP.

El flujo principal será MQTT:

```text
YF-S201
    ↓
ESP32
    ↓
MQTT
    ↓
Backend
    ↓
ReceiveReading
    ↓
PostgreSQL
```

Por esta razón:

```text
ReceiveReading
```

es un caso de uso del backend, pero **no necesariamente un endpoint REST público**.

El procesamiento MQTT estará documentado en:

```text
08-mqtt-iot.md
```

---

# 9. Alertas

Ruta base:

```text
/api/v1/alerts
```

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/` | Consultar alertas |
| POST | `/` | Crear alerta cuando corresponda |
| PATCH | `/:alertId/resolve` | Resolver alerta |

### Consultar alertas

```http
GET /api/v1/alerts
```

Caso de uso:

```text
GetAlerts
```

### Resolver alerta

```http
PATCH /api/v1/alerts/:alertId/resolve
```

Caso de uso:

```text
ResolveAlert
```

Las alertas podrán generarse como consecuencia de eventos internos.

Ejemplo:

```text
ReadingReceived
       ↓
Analizar consumo
       ↓
Detectar condición anormal
       ↓
AlertTriggered
       ↓
Crear alerta
```

---

# 10. Tarifas

Ruta base:

```text
/api/v1/tariffs
```

Las operaciones exactas de administración dependerán del modelo definitivo de tarifas de la BD.

Como mínimo, la API deberá permitir consultar la tarifa aplicable para realizar los cálculos de costo.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/` | Consultar tarifas |
| GET | `/:tariffId` | Consultar tarifa |
| GET | `/home/:homeId` | Consultar tarifa de un hogar |

La estructura de tarifas debe mantenerse coherente con el modelo definitivo de la BD. La auditoría identificó precisamente inconsistencias relacionadas con `fixed_charge`, histórico de tarifas y estrato, por lo que estos endpoints no deben cerrarse definitivamente hasta terminar esas correcciones.

---

# 11. Metas

Ruta base:

```text
/api/v1/goals
```

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/` | Crear meta |
| GET | `/` | Consultar metas |
| GET | `/:goalId` | Consultar una meta |
| PUT | `/:goalId` | Actualizar meta |
| DELETE | `/:goalId` | Eliminar/desactivar meta |

Casos de uso:

```text
CreateGoal
GetGoals
GetGoal
UpdateGoal
DeleteGoal
```

Los nombres de los casos de uso podrán ajustarse cuando se defina completamente el dominio de metas.

---

# 12. Modo vacaciones

Ruta base:

```text
/api/v1/vacation
```

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/activate` | Activar modo vacaciones |
| POST | `/deactivate` | Desactivar modo vacaciones |
| GET | `/status` | Consultar estado |

Casos de uso:

```text
ActivateVacation
DeactivateVacation
GetVacationStatus
```

El modo vacaciones podrá afectar el comportamiento automático de los dispositivos y actuadores según las reglas de negocio que se definan.

---

# 13. Actuadores

Este módulo es especialmente importante para la parte IoT de Hidro Smart.

Ruta base:

```text
/api/v1/actuators
```

Los actuadores contemplados son:

```text
Electroválvula
Hidrobomba
```

---

## Electroválvula

| Método | Endpoint | Acción |
|---|---|---|
| POST | `/:actuatorId/valve/open` | Abrir electroválvula |
| POST | `/:actuatorId/valve/close` | Cerrar electroválvula |

### Abrir

```http
POST /api/v1/actuators/:actuatorId/valve/open
```

Caso de uso:

```text
OpenValve
```

### Cerrar

```http
POST /api/v1/actuators/:actuatorId/valve/close
```

Caso de uso:

```text
CloseValve
```

---

# 14. Hidrobomba

| Método | Endpoint | Acción |
|---|---|---|
| POST | `/:actuatorId/pump/start` | Encender bomba |
| POST | `/:actuatorId/pump/stop` | Apagar bomba |

### Encender

```http
POST /api/v1/actuators/:actuatorId/pump/start
```

Caso de uso:

```text
StartPump
```

### Apagar

```http
POST /api/v1/actuators/:actuatorId/pump/stop
```

Caso de uso:

```text
StopPump
```

---

# 15. Estado de los actuadores

```http
GET /api/v1/actuators/:actuatorId/status
```

Caso de uso:

```text
GetActuatorStatus
```

El estado real deberá poder sincronizarse con el ESP32 mediante MQTT.

Flujo:

```text
ESP32
   ↓
MQTT
   ↓
actuator-status.handler.js
   ↓
Backend
   ↓
Estado del actuador
```

---

# 16. Seguridad para actuadores

Los endpoints de actuadores deben tener controles adicionales.

No será suficiente con comprobar que el usuario esté autenticado.

El backend deberá comprobar:

```text
Usuario autenticado
        ↓
Tiene acceso al hogar
        ↓
Tiene acceso al dispositivo
        ↓
Tiene permiso para controlar actuadores
        ↓
Comando permitido
        ↓
Enviar MQTT
```

Esto evita que un usuario pueda controlar una electroválvula o hidrobomba perteneciente a otro hogar.

La seguridad y el aislamiento entre hogares son puntos importantes de la revisión actual de la BD.

---

# 17. Flujo de un comando hacia el ESP32

Ejemplo: abrir la electroválvula.

```text
Frontend
   │
   │ POST
   ▼
/api/v1/actuators/123/valve/open
   │
   ▼
Route
   │
   ▼
Authentication Middleware
   │
   ▼
Authorization Middleware
   │
   ▼
ActuatorController
   │
   ▼
OpenValve
   │
   ▼
IMqttService
   │
   ▼
MQTT Publisher
   │
   ▼
ESP32
   │
   ▼
MOSFET
   │
   ▼
Electroválvula 12 V
```

---

# 18. Respuesta de operaciones sobre actuadores

Una respuesta inicial podría utilizar la siguiente estructura:

```json
{
  "success": true,
  "message": "Comando enviado correctamente",
  "data": {
    "actuatorId": "123",
    "command": "OPEN"
  }
}
```

El estado físico final deberá confirmarse mediante la respuesta/telemetría del dispositivo cuando corresponda.

Por lo tanto:

```text
Comando enviado
        ≠
Actuador físicamente confirmado
```

El backend debe distinguir ambos estados.

---

# 19. Resumen de endpoints

## Auth

```text
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout
```

## Users

```text
GET    /api/v1/users/me
PUT    /api/v1/users/me
DELETE /api/v1/users/me
```

## Homes

```text
POST   /api/v1/homes
GET    /api/v1/homes
GET    /api/v1/homes/:homeId
PUT    /api/v1/homes/:homeId

GET    /api/v1/homes/:homeId/members
POST   /api/v1/homes/:homeId/members
DELETE /api/v1/homes/:homeId/members/:userId
```

## Devices

```text
POST   /api/v1/devices
GET    /api/v1/devices
GET    /api/v1/devices/:deviceId
PUT    /api/v1/devices/:deviceId
GET    /api/v1/devices/:deviceId/status
PUT    /api/v1/devices/:deviceId/config
```

## Consumption

```text
GET    /api/v1/consumption/current
GET    /api/v1/consumption/history
GET    /api/v1/consumption/summary
```

## Alerts

```text
GET    /api/v1/alerts
POST   /api/v1/alerts
PATCH  /api/v1/alerts/:alertId/resolve
```

## Tariffs

```text
GET    /api/v1/tariffs
GET    /api/v1/tariffs/:tariffId
GET    /api/v1/tariffs/home/:homeId
```

## Goals

```text
POST   /api/v1/goals
GET    /api/v1/goals
GET    /api/v1/goals/:goalId
PUT    /api/v1/goals/:goalId
DELETE /api/v1/goals/:goalId
```

## Vacation

```text
POST   /api/v1/vacation/activate
POST   /api/v1/vacation/deactivate
GET    /api/v1/vacation/status
```

## Actuators

```text
POST   /api/v1/actuators/:actuatorId/valve/open
POST   /api/v1/actuators/:actuatorId/valve/close

POST   /api/v1/actuators/:actuatorId/pump/start
POST   /api/v1/actuators/:actuatorId/pump/stop

GET    /api/v1/actuators/:actuatorId/status
```

---

# 20. Relación Endpoint → Controller → Use Case

| Módulo | Controller | Use Case |
|---|---|---|
| Auth | `auth.controller.js` | `RegisterUser`, `LoginUser`, `RefreshToken`, `LogoutUser` |
| User | `user.controller.js` | `GetUser`, `UpdateUser`, `DeleteUser` |
| Home | `home.controller.js` | `CreateHome`, `GetHome`, `UpdateHome`, `ManageMembers` |
| Device | `device.controller.js` | `RegisterDevice`, `UpdateDevice`, `GetDevice`, `GetDeviceStatus`, `ConfigureDevice` |
| Consumption | `consumption.controller.js` | `GetCurrentConsumption`, `GetConsumptionHistory`, `GetConsumptionSummary` |
| Alert | `alert.controller.js` | `CreateAlert`, `GetAlerts`, `ResolveAlert` |
| Actuator | `actuator.controller.js` | `OpenValve`, `CloseValve`, `StartPump`, `StopPump`, `GetActuatorStatus` |
| Tariff | `tariff.controller.js` | Casos de uso de tarifas |
| Goal | `goal.controller.js` | Casos de uso de metas |
| Vacation | `vacation.controller.js` | Casos de uso de modo vacaciones |

---

# 21. Flujo general de un endpoint

Todos los endpoints protegidos seguirán aproximadamente este flujo:

```text
HTTP Request
     ↓
Route
     ↓
Rate Limit
     ↓
Authentication
     ↓
Authorization
     ↓
Validation
     ↓
Controller
     ↓
Use Case
     ↓
Domain
     ↓
Repository / Service
     ↓
Database / MQTT
     ↓
Response
```

---

# 22. Regla importante

Los endpoints no deben contener la lógica principal del sistema.

Incorrecto:

```text
Controller
    ↓
SQL directamente
    ↓
MQTT directamente
```

Correcto:

```text
Controller
    ↓
Use Case
    ↓
Port
    ↓
Infrastructure
```

Esto mantiene la API desacoplada y facilita las pruebas y el mantenimiento.

---

# 23. Estado del documento

Este documento representa la **propuesta inicial de endpoints** para Hidro Smart.

Antes de considerar la API como definitiva se deberá comprobar cada endpoint contra:

1. Modelo definitivo de PostgreSQL.
2. Casos de uso.
3. Reglas de negocio.
4. Sistema de autenticación.
5. Sistema de autorización.
6. Comunicación MQTT.
7. Integración con el ESP32.
8. Requerimientos del frontend.

Especialmente, los módulos de **tarifas, metas, vacaciones y actuadores** deberán revisarse junto con sus modelos definitivos antes de implementar todos sus endpoints.