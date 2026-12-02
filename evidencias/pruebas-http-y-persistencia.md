# Evidencia de pruebas HTTP y persistencia en `db.json`

## 1. Pruebas de códigos HTTP sobre `json-server db.json`

| Operación | Método y Ruta | Código HTTP recibido | Resultado |
| :--- | :--- | :--- | :--- |
| Consultar listado | `GET /aprendices` | `200 OK` | Listado devuelto correctamente |
| Registrar aprendiz | `POST /aprendices` | `201 Created` | Registro creado con ID `ByBMmFtQRcA` |
| Actualizar estado | `PATCH /aprendices/ByBMmFtQRcA` | `200 OK` | Estado actualizado a `Inactivo` |
| Recurso inexistente | `GET /aprendices/999999` | `404 Not Found` | Capturado sin bloquear la app |
| Eliminar prueba | `DELETE /aprendices/ByBMmFtQRcA` | `200 OK` | Registro de prueba eliminado |

## 2. Verificación de persistencia en `db.json`

Durante la ejecución de `POST /aprendices`, el nuevo objeto JSON (`"documento": "1008877665"`, `"nombres": "Camila"`) se escribió físicamente en `db.json` (`DB_PERSISTED_AFTER_POST=True`) y posteriormente fue retirado mediante `DELETE` para mantener limpios los datos reales.

## 3. Datos persistidos por el usuario en `db.json`

En `db.json` también consta la persistencia de registros agregados desde la interfaz web (por ejemplo el aprendiz `id: "Y1czGIGVrRo"`, documento `1034245062`).
