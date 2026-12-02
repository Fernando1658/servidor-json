# Servidor JSON — Gestión Académica (v1.0.0)

Sistema web CRUD conectado a `json-server` (`message.json`) con interfaz HTML, CSS y JavaScript para gestionar todos los módulos académicos:

- **Estudiantes** (`/aprendices`)
- **Profesores** (`/instructores`)
- **Programas** (`/programas`)
- **Cursos** (`/cursos`)
- **Matrículas** (`/matriculas`)
- **Calificaciones** (`/calificaciones`)

## Inicio rápido

1. Si acabas de clonar el repositorio, instala las dependencias una sola vez:
   ```cmd
   npm install
   ```
2. Entra a la carpeta e inicia el servidor:
   ```cmd
   cd "C:\Users\Kevin Martinez\Desktop\servidor"
   npx json-server message.json
   ```
3. Abre en el navegador: `http://localhost:3000/`

Para más detalles sobre el uso de la interfaz y las pruebas en Postman, consulta [COMO_USAR.md](COMO_USAR.md).
