# Guía rápida: Gestión Académica (`json-server`)

Este proyecto usa **HTML, CSS, JavaScript** y el **`json-server` + `message.json`** que ya venían en la carpeta `servidor`.

---

## 1. Cómo encender el servidor desde CMD

1. Abre **CMD** (Símbolo del sistema).
2. Entra a la carpeta con su dirección:

```cmd
cd "C:\Users\Kevin Martinez\Desktop\servidor"
```

3. Enciende el servidor:

```cmd
npx json-server message.json
```

> **Atajo:** Abre la carpeta `servidor` en Windows, haz clic en la barra de dirección arriba, escribe `cmd`, presiona **Enter** y ejecuta `npx json-server message.json`.

**No cierres esa ventana negra** mientras uses la página o Postman.

---

## 2. Cómo usar la página web

1. Abre tu navegador en: `http://localhost:3000/`
2. Verás el **Panel Principal (Inicio)** con tarjetas para entrar a todos los formularios:
   - **Estudiantes**, **Profesores**, **Programas**, **Cursos**, **Matrículas** y **Calificaciones**.
3. También puedes cambiar entre formularios desde el **botón de menú (`☰`) en la esquina superior izquierda** (permanece oculto hasta que lo abras).
4. En cada formulario puedes **buscar, filtrar, registrar, editar, cambiar estado y eliminar**.

---

## 3. Cómo probar en Postman

1. Abre **Postman** (o la extensión en VS Code), haz clic en **Import** y selecciona:
   `postman/Sistema_Academico_CRUD.postman_collection.json`
2. Rutas disponibles sobre `http://localhost:3000`:
   - `/aprendices`, `/instructores`, `/programas`, `/cursos`, `/matriculas`, `/calificaciones`
   - Soporta `GET`, `POST`, `PUT`, `PATCH` y `DELETE`.

---

## 4. Orden de las carpetas

- `public/` → Página web (`index.html`, `css/styles.css`, `js/app.js`).
- `postman/` → Colección lista para importar en Postman.
- `message.json` → Base de datos JSON donde se guardan los registros.
- `COMO_USAR.md` → Esta guía.
