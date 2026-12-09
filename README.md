# Servidor JSON — Gestión Académica (`v1.3.4`)

Aplicación web modular con **HTML, CSS y JavaScript** para el consumo de una API REST simulada con **`json-server`** usando el archivo `db.json` en el puerto `3000`.

---

## Estructura del proyecto

```text
servidor/
├── public/
│   ├── index.html          # Estructura semántica y vistas (Inicio + CRUD + Modal)
│   ├── css/
│   │   └── styles.css      # Estilos responsivos y tema visual
│   └── js/
│       ├── api.js          # Capa HTTP dedicada exclusivamente a fetch (200, 201, 404)
│       └── app.js          # Lógica de interfaz, validaciones y eventos del DOM
├── postman/
│   └── Sistema_Academico_CRUD.postman_collection.json
├── evidencias/
│   ├── 01-logs-servidor.png
│   ├── 02-panel-principal.png
│   ├── logs-servidor.txt
│   └── pruebas-http-y-persistencia.md
├── db.json                 # Base de datos JSON persistente para json-server
├── package.json
└── .gitignore
```

---

## Requisitos e instalación

1. Tener instalado **Node.js** (incluye `npm` y `npx`).
2. Clonar el repositorio e instalar las dependencias:

```bash
git clone https://github.com/Fernando1658/servidor-json.git
cd servidor-json
npm install
```

---

## Ejecución del proyecto

Inicia `json-server` con `db.json` en el puerto `3000`:

```bash
npx json-server db.json
```

Luego abre en tu navegador:

- **Interfaz web:** `http://localhost:3000/`
- **Recursos REST:** `/aprendices`, `/instructores`, `/programas`, `/cursos`, `/matriculas`, `/calificaciones`

---

## Funcionalidades implementadas

- **Gestión de aprendices:** Listado (`GET`), registro (`POST`) con validación de documento duplicado, alternancia de estado `Activo`/`Inactivo` (`PATCH`) y eliminación con confirmación (`DELETE`).
- **Validación de edades (contexto SENA):** El aplicativo está orientado a un instituto de formación como el **SENA**, por lo que exige una edad de **14 a 100 años** para los aprendices/estudiantes y de **18 a 100 años** (mayoría de edad) para los instructores.
- **Oferta académica:** Consulta de **Programas** (con duración en meses) y **Cursos** (con intensidad horaria y profesor asignado).
- **Matrículas:** Registro (`POST`) con listas desplegables (`<select>`) cargadas dinámicamente desde `/aprendices` y `/cursos`.
- **Calificaciones:** Consulta de notas y observaciones resaltando visualmente las calificaciones inferiores a `3.0`.
- **Manejo de códigos HTTP:** `api.js` distingue explícitamente `200 OK`, `201 Created` y `404 Not Found`, e incluye el botón **Probar 404** para ejecutar una prueba controlada sobre un recurso inexistente (`/999999`) sin bloquear la aplicación.

---

## Flujo de ramas Git

- `main`: Versión estable en producción.
- `QA`: Rama de validación y pruebas antes de pasar a `main`.
- `dev`: Rama de desarrollo e integración de cambios.

---

## Evidencias

- Logs reales del servidor: [evidencias/logs-servidor.txt](evidencias/logs-servidor.txt)
- Pruebas HTTP (`200`, `201`, `404`) y verificación de persistencia en `db.json`: [evidencias/pruebas-http-y-persistencia.md](evidencias/pruebas-http-y-persistencia.md)

### Capturas de pantalla

**1. Servidor `json-server db.json` activo en el puerto `3000`:**

![Logs del servidor](evidencias/01-logs-servidor.png)

**2. Interfaz web en `http://localhost:3000/` (Panel Principal):**

![Interfaz Panel Principal](evidencias/02-panel-principal.png)
