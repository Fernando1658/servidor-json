import {
  HttpError,
  obtenerRegistros,
  obtenerPorId,
  crearRegistro,
  actualizarRegistro,
  actualizarParcial,
  eliminarRegistroApi,
} from "./api.js";

const MODULOS = {
  aprendices: {
    titulo: "Estudiantes",
    singular: "estudiante",
    subtitulo: "Gestión y registro de estudiantes",
    descripcionResumen: "Consulta, registra y actualiza los datos personales y el estado de cada estudiante.",
    endpoint: "aprendices",
    busqueda: "Buscar por documento, nombre, correo o ciudad...",
    estadoConfig: { tipo: "texto", activo: "Activo", inactivo: "Inactivo" },
    columnas: [
      { key: "id", label: "ID", tipo: "id" },
      { label: "Estudiante", tipo: "persona", subKey: "correo" },
      { key: "documento", label: "Documento", tipo: "num" },
      { key: "telefono", label: "Teléfono", tipo: "num" },
      { key: "ciudad", label: "Ciudad" },
      { key: "fechaNacimiento", label: "Nacimiento", tipo: "num" },
      { key: "estado", label: "Estado", tipo: "estado" },
    ],
    campos: [
      { name: "documento", label: "Documento *", type: "text", required: true, full: true, minLength: 6, maxLength: 11, pattern: /^[0-9]+$/, patternMsg: "solo debe contener números (6 a 11 dígitos)", placeholder: "Ej. 1004567890" },
      { name: "nombres", label: "Nombres *", type: "text", required: true, minLength: 2, maxLength: 40, pattern: /^[a-zA-ZÁÉÍÓÚáéíóúÑñÜü\s'-]+$/, patternMsg: "solo debe contener letras", placeholder: "Ej. Laura Sofía" },
      { name: "apellidos", label: "Apellidos *", type: "text", required: true, minLength: 2, maxLength: 40, pattern: /^[a-zA-ZÁÉÍÓÚáéíóúÑñÜü\s'-]+$/, patternMsg: "solo debe contener letras", placeholder: "Ej. Vargas Rojas" },
      { name: "correo", label: "Correo electrónico *", type: "email", required: true, full: true, minLength: 6, maxLength: 80, placeholder: "correo@ejemplo.com" },
      { name: "estado", label: "Estado *", type: "select", required: true, options: [
        { value: "Activo", label: "Activo" },
        { value: "Inactivo", label: "Inactivo" },
      ]},
      { name: "telefono", label: "Teléfono", type: "tel", minLength: 7, maxLength: 10, pattern: /^[0-9]+$/, patternMsg: "solo debe contener números (7 a 10 dígitos)", placeholder: "Ej. 3001234567" },
      { name: "ciudad", label: "Ciudad", type: "text", minLength: 2, maxLength: 40, pattern: /^[a-zA-ZÁÉÍÓÚáéíóúÑñÜü\s'-]+$/, patternMsg: "solo debe contener letras", placeholder: "Ej. Neiva" },
      { name: "fechaNacimiento", label: "Fecha de nacimiento", type: "date", minAgeYears: 14, maxAgeYears: 100 },
    ],
  },

  instructores: {
    titulo: "Profesores",
    singular: "profesor",
    subtitulo: "Directorio de docentes y especialidades",
    descripcionResumen: "Administra la información de los profesores, su especialidad y disponibilidad.",
    endpoint: "instructores",
    busqueda: "Buscar por documento, nombre, correo o especialidad...",
    estadoConfig: { tipo: "booleano", activoLabel: "Activo", inactivoLabel: "Inactivo" },
    columnas: [
      { key: "id", label: "ID", tipo: "id" },
      { label: "Profesor", tipo: "persona", subKey: "correo" },
      { key: "documento", label: "Documento", tipo: "num" },
      { key: "especialidad", label: "Especialidad" },
      { key: "estado", label: "Estado", tipo: "estado" },
    ],
    campos: [
      { name: "documento", label: "Documento *", type: "text", required: true, full: true, minLength: 6, maxLength: 11, pattern: /^[0-9]+$/, patternMsg: "solo debe contener números (6 a 11 dígitos)", placeholder: "Ej. 12345678" },
      { name: "nombres", label: "Nombres *", type: "text", required: true, minLength: 2, maxLength: 40, pattern: /^[a-zA-ZÁÉÍÓÚáéíóúÑñÜü\s'-]+$/, patternMsg: "solo debe contener letras", placeholder: "Ej. Carlos" },
      { name: "apellidos", label: "Apellidos *", type: "text", required: true, minLength: 2, maxLength: 40, pattern: /^[a-zA-ZÁÉÍÓÚáéíóúÑñÜü\s'-]+$/, patternMsg: "solo debe contener letras", placeholder: "Ej. Ramírez" },
      { name: "correo", label: "Correo electrónico *", type: "email", required: true, full: true, minLength: 6, maxLength: 80, placeholder: "profesor@ejemplo.com" },
      { name: "especialidad", label: "Especialidad *", type: "text", required: true, minLength: 3, maxLength: 60, placeholder: "Ej. Desarrollo de Software" },
      { name: "estado", label: "Estado *", type: "booleanSelect", required: true, options: [
        { value: "true", label: "Activo" },
        { value: "false", label: "Inactivo" },
      ]},
      { name: "fechaNacimiento", label: "Fecha de nacimiento", type: "date", full: true, minAgeYears: 18, maxAgeYears: 100 },
    ],
  },

  programas: {
    titulo: "Programas",
    singular: "programa",
    subtitulo: "Programas académicos de formación",
    descripcionResumen: "Controla el código, nivel académico y duración en meses de cada programa.",
    endpoint: "programas",
    busqueda: "Buscar por nombre, código o nivel...",
    estadoConfig: { tipo: "booleano", activoLabel: "Activo", inactivoLabel: "Inactivo" },
    columnas: [
      { key: "id", label: "ID", tipo: "id" },
      { key: "nombre", label: "Programa", subKey: "nivel", tipo: "doble" },
      { key: "codigo", label: "Código", tipo: "num" },
      { key: "duracion", label: "Duración (meses)", tipo: "num" },
      { key: "estado", label: "Estado", tipo: "estado" },
    ],
    campos: [
      { name: "nombre", label: "Nombre del programa *", type: "text", required: true, full: true, minLength: 3, maxLength: 80, placeholder: "Ej. Análisis y Desarrollo de Software" },
      { name: "codigo", label: "Código *", type: "text", required: true, minLength: 2, maxLength: 12, pattern: /^[a-zA-Z0-9-]+$/, patternMsg: "solo puede contener letras, números o guiones (sin espacios)", placeholder: "Ej. ADSO" },
      { name: "nivel", label: "Nivel *", type: "select", required: true, options: [
        { value: "Técnico", label: "Técnico" },
        { value: "Tecnólogo", label: "Tecnólogo" },
        { value: "Especialización", label: "Especialización" },
      ]},
      { name: "duracion", label: "Duración (meses) *", type: "number", required: true, integer: true, min: 1, max: 120, placeholder: "Ej. 24" },
      { name: "estado", label: "Estado *", type: "booleanSelect", required: true, options: [
        { value: "true", label: "Activo" },
        { value: "false", label: "Inactivo" },
      ]},
      { name: "fechaNacimiento", label: "Fecha de nacimiento", type: "date", full: true, minAgeYears: 18, maxAgeYears: 100 },
    ],
  },

  cursos: {
    titulo: "Cursos",
    singular: "curso",
    subtitulo: "Asignaturas y carga horaria",
    descripcionResumen: "Organiza los cursos disponibles, su intensidad horaria y el profesor asignado.",
    endpoint: "cursos",
    busqueda: "Buscar por nombre, descripción o profesor...",
    estadoConfig: { tipo: "texto", activo: "Disponible", inactivo: "No disponible" },
    relaciones: ["instructores"],
    columnas: [
      { key: "id", label: "ID", tipo: "id" },
      { key: "nombre", label: "Curso", subKey: "descripcion", tipo: "doble" },
      { key: "horas", label: "Horas", tipo: "num" },
      { key: "instructorId", label: "Profesor", tipo: "relacion", modulo: "instructores" },
      { key: "estado", label: "Estado", tipo: "estado" },
    ],
    campos: [
      { name: "nombre", label: "Nombre del curso *", type: "text", required: true, full: true, minLength: 3, maxLength: 80, placeholder: "Ej. Fundamentos de Java" },
      { name: "descripcion", label: "Descripción *", type: "textarea", required: true, full: true, minLength: 10, maxLength: 250, placeholder: "Describe brevemente el curso..." },
      { name: "horas", label: "Horas *", type: "number", required: true, integer: true, min: 1, max: 2000, placeholder: "Ej. 60" },
      { name: "instructorId", label: "Profesor *", type: "relation", modulo: "instructores", required: true },
      { name: "estado", label: "Estado *", type: "select", required: true, full: true, options: [
        { value: "Disponible", label: "Disponible" },
        { value: "No disponible", label: "No disponible" },
      ]},
    ],
  },

  matriculas: {
    titulo: "Matrículas",
    singular: "matrícula",
    subtitulo: "Inscripción de estudiantes en cursos",
    descripcionResumen: "Asocia estudiantes con cursos activos y gestiona su fecha y estado de matrícula.",
    endpoint: "matriculas",
    busqueda: "Buscar por estudiante, curso o fecha...",
    estadoConfig: { tipo: "texto", activo: "Matriculado", inactivo: "Retirado" },
    relaciones: ["aprendices", "cursos"],
    columnas: [
      { key: "id", label: "ID", tipo: "id" },
      { key: "aprendizId", label: "Estudiante", tipo: "relacion", modulo: "aprendices" },
      { key: "cursoId", label: "Curso", tipo: "relacion", modulo: "cursos" },
      { key: "fechaMatricula", label: "Fecha", tipo: "num" },
      { key: "estado", label: "Estado", tipo: "estado" },
    ],
    campos: [
      { name: "aprendizId", label: "Estudiante *", type: "relation", modulo: "aprendices", required: true, full: true },
      { name: "cursoId", label: "Curso *", type: "relation", modulo: "cursos", required: true, full: true },
      { name: "fechaMatricula", label: "Fecha de matrícula *", type: "date", required: true, minDate: "2000-01-01", maxDate: "2100-12-31" },
      { name: "estado", label: "Estado *", type: "select", required: true, options: [
        { value: "Matriculado", label: "Matriculado" },
        { value: "Retirado", label: "Retirado" },
      ]},
    ],
  },

  calificaciones: {
    titulo: "Calificaciones",
    singular: "calificación",
    subtitulo: "Registro de notas y observaciones",
    descripcionResumen: "Registra notas académicas, observaciones y fecha de evaluación por matrícula.",
    endpoint: "calificaciones",
    busqueda: "Buscar por estudiante, curso u observación...",
    estadoConfig: null,
    relaciones: ["matriculas", "aprendices", "cursos"],
    columnas: [
      { key: "id", label: "ID", tipo: "id" },
      { key: "matriculaId", label: "Matrícula", tipo: "relacion", modulo: "matriculas" },
      { key: "nota", label: "Nota", tipo: "nota" },
      { key: "observacion", label: "Observación" },
      { key: "fecha", label: "Fecha", tipo: "num" },
    ],
    campos: [
      { name: "matriculaId", label: "Matrícula (Estudiante - Curso) *", type: "relation", modulo: "matriculas", required: true, full: true },
      { name: "nota", label: "Nota (0.0 a 5.0) *", type: "number", required: true, min: 0, max: 5, step: "0.1", placeholder: "Ej. 4.5" },
      { name: "fecha", label: "Fecha *", type: "date", required: true, minDate: "2000-01-01", maxDate: "2100-12-31" },
      { name: "observacion", label: "Observación", type: "text", full: true, minLength: 3, maxLength: 150, placeholder: "Ej. Excelente desempeño" },
    ],
  },
};

let vistaActual = "inicio";
let datosCache = {};
let idEnEdicion = null;
let timerToast = null;

// Referencias del DOM
const btnMenu = document.getElementById("btnMenu");
const btnCerrarMenu = document.getElementById("btnCerrarMenu");
const sideMenu = document.getElementById("sideMenu");
const menuBackdrop = document.getElementById("menuBackdrop");
const sideNav = document.getElementById("sideNav");

const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");
const btnVolverInicio = document.getElementById("btnVolverInicio");
const btnNuevo = document.getElementById("btnNuevo");

const homeView = document.getElementById("homeView");
const homeGrid = document.getElementById("homeGrid");
const crudView = document.getElementById("crudView");

const statLabel1 = document.getElementById("statLabel1");
const statLabel2 = document.getElementById("statLabel2");
const statLabel3 = document.getElementById("statLabel3");
const statValue1 = document.getElementById("statValue1");
const statValue2 = document.getElementById("statValue2");
const statValue3 = document.getElementById("statValue3");

const searchInput = document.getElementById("searchInput");
const estadoFilter = document.getElementById("estadoFilter");
const btnRefrescar = document.getElementById("btnRefrescar");
const btnPrueba404 = document.getElementById("btnPrueba404");
const tableWrapper = document.getElementById("tableWrapper");
const loadingState = document.getElementById("loadingState");
const tableHead = document.getElementById("tableHead");
const tableBody = document.getElementById("tableBody");
const emptyState = document.getElementById("emptyState");

const crudModal = document.getElementById("crudModal");
const modalTitle = document.getElementById("modalTitle");
const btnCerrarModal = document.getElementById("btnCerrarModal");
const btnCancelar = document.getElementById("btnCancelar");
const crudForm = document.getElementById("crudForm");
const dynamicFields = document.getElementById("dynamicFields");
const formError = document.getElementById("formError");
const btnGuardar = document.getElementById("btnGuardar");

const confirmModal = document.getElementById("confirmModal");
const confirmMessage = document.getElementById("confirmMessage");
const btnCerrarConfirm = document.getElementById("btnCerrarConfirm");
const btnCancelarConfirm = document.getElementById("btnCancelarConfirm");
const btnAceptarConfirm = document.getElementById("btnAceptarConfirm");

const toast = document.getElementById("toast");

function abrirMenu() {
  sideMenu.classList.add("open");
  sideMenu.setAttribute("aria-hidden", "false");
  menuBackdrop.classList.remove("hidden");
  btnMenu.setAttribute("aria-expanded", "true");
}

function cerrarMenu() {
  sideMenu.classList.remove("open");
  sideMenu.setAttribute("aria-hidden", "true");
  menuBackdrop.classList.add("hidden");
  btnMenu.setAttribute("aria-expanded", "false");
}

function mostrarAviso(mensaje, esError = false) {
  toast.textContent = mensaje;
  toast.classList.toggle("toast-error", esError);
  toast.classList.remove("hidden");
  clearTimeout(timerToast);
  timerToast = setTimeout(() => toast.classList.add("hidden"), 3000);
}

function escaparHtml(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function marcarMenuActivo(vista) {
  sideNav.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === vista);
  });
}

function obtenerTextoRelacion(moduloRel, idRel) {
  const lista = datosCache[moduloRel] || [];
  const registro = lista.find((item) => String(item.id) === String(idRel));
  if (!registro) return `ID ${idRel}`;

  if (moduloRel === "aprendices" || moduloRel === "instructores") {
    return `${registro.nombres} ${registro.apellidos}`;
  }
  if (moduloRel === "cursos" || moduloRel === "programas") {
    return registro.nombre;
  }
  if (moduloRel === "matriculas") {
    const aprendiz = obtenerTextoRelacion("aprendices", registro.aprendizId);
    const curso = obtenerTextoRelacion("cursos", registro.cursoId);
    return `#${registro.id} — ${aprendiz} (${curso})`;
  }
  return `ID ${registro.id}`;
}

function esRegistroActivo(moduloCfg, registro) {
  if (!moduloCfg.estadoConfig) {
    return Number(registro.nota) >= 3;
  }
  if (moduloCfg.estadoConfig.tipo === "booleano") {
    return registro.estado === true;
  }
  return registro.estado === moduloCfg.estadoConfig.activo;
}

function obtenerTextoEstado(moduloCfg, registro) {
  if (moduloCfg.estadoConfig.tipo === "booleano") {
    return registro.estado ? moduloCfg.estadoConfig.activoLabel : moduloCfg.estadoConfig.inactivoLabel;
  }
  return registro.estado;
}

// Cargar vista Index / Inicio con todos los formularios
async function cargarInicio() {
  vistaActual = "inicio";
  marcarMenuActivo("inicio");
  if (window.location.hash && window.location.hash !== "#inicio") {
    history.replaceState(null, "", "#inicio");
  }

  pageTitle.textContent = "Panel Principal";
  pageSubtitle.textContent = "Selecciona el formulario que deseas gestionar";
  btnVolverInicio.classList.add("hidden");
  btnNuevo.classList.add("hidden");

  homeView.classList.remove("hidden");
  crudView.classList.add("hidden");
  homeGrid.innerHTML = '<div class="loading-state">Cargando formularios...</div>';

  try {
    const claves = Object.keys(MODULOS);
    await Promise.all(
      claves.map(async (ep) => {
        const { status, data } = await obtenerRegistros(ep);
        if (status === 200) {
          datosCache[ep] = data;
        }
      })
    );
  } catch (err) {
    mostrarAviso(err.message || "No se pudieron cargar los datos. Verifica que el servidor esté encendido.", true);
  }

  renderInicio();
}

function renderInicio() {
  homeGrid.innerHTML = Object.entries(MODULOS)
    .map(([key, cfg]) => {
      const cantidad = (datosCache[key] || []).length;
      return `
        <article class="module-card">
          <div>
            <div class="module-top">
              <h3 class="module-name">${escaparHtml(cfg.titulo)}</h3>
              <span class="module-count">${cantidad} registros</span>
            </div>
            <p class="module-desc">${escaparHtml(cfg.descripcionResumen)}</p>
          </div>
          <div class="module-actions">
            <button class="btn btn-ghost btn-sm" type="button" data-open-module="${key}">
              Ver listado
            </button>
            <button class="btn btn-primary btn-sm" type="button" data-new-module="${key}">
              + Registrar
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

// Cargar módulo CRUD específico
async function cargarModulo(nombreModulo, abrirFormularioAlEntrar = false) {
  vistaActual = nombreModulo;
  const cfg = MODULOS[nombreModulo];
  marcarMenuActivo(nombreModulo);
  if (window.location.hash !== `#${nombreModulo}`) {
    history.replaceState(null, "", `#${nombreModulo}`);
  }

  pageTitle.textContent = cfg.titulo;
  pageSubtitle.textContent = cfg.subtitulo;
  btnVolverInicio.classList.remove("hidden");
  btnNuevo.classList.remove("hidden");
  btnNuevo.textContent = `+ Nuevo ${cfg.singular}`;

  homeView.classList.add("hidden");
  crudView.classList.remove("hidden");
  tableWrapper.classList.add("hidden");
  emptyState.classList.add("hidden");
  loadingState.classList.remove("hidden");

  searchInput.value = "";
  searchInput.placeholder = cfg.busqueda;
  configurarFiltroEstado(cfg);

  try {
    const endpoints = [cfg.endpoint, ...(cfg.relaciones || [])];
    const unicos = [...new Set(endpoints)];

    await Promise.all(
      unicos.map(async (ep) => {
        const { status, data } = await obtenerRegistros(ep);
        if (status === 200) {
          datosCache[ep] = data;
        }
      })
    );

    loadingState.classList.add("hidden");
    actualizarResumen(cfg);
    renderTabla(cfg);
    if (abrirFormularioAlEntrar) {
      abrirModal();
    }
  } catch (err) {
    loadingState.classList.add("hidden");
    emptyState.classList.remove("hidden");
    mostrarAviso(err.message || "No se pudieron cargar los datos del servidor.", true);
  }
}

function configurarFiltroEstado(cfg) {
  if (!cfg.estadoConfig) {
    estadoFilter.innerHTML = `
      <option value="Todos">Todas las notas</option>
      <option value="Aprobado">Aprobadas (>= 3.0)</option>
      <option value="Refuerzo">Refuerzo (< 3.0)</option>
    `;
    return;
  }
  const activoTxt = cfg.estadoConfig.tipo === "booleano"
    ? cfg.estadoConfig.activoLabel
    : cfg.estadoConfig.activo;
  const inactivoTxt = cfg.estadoConfig.tipo === "booleano"
    ? cfg.estadoConfig.inactivoLabel
    : cfg.estadoConfig.inactivo;

  estadoFilter.innerHTML = `
    <option value="Todos">Todos los estados</option>
    <option value="ACTIVO">${escaparHtml(activoTxt)}</option>
    <option value="INACTIVO">${escaparHtml(inactivoTxt)}</option>
  `;
}

function actualizarResumen(cfg) {
  const lista = datosCache[cfg.endpoint] || [];
  const total = lista.length;
  const activos = lista.filter((item) => esRegistroActivo(cfg, item)).length;

  statLabel1.textContent = `Total ${cfg.titulo.toLowerCase()}`;
  statValue1.textContent = total;
  statValue2.textContent = activos;
  statValue3.textContent = total - activos;

  if (!cfg.estadoConfig) {
    statLabel2.textContent = "Aprobadas (>= 3.0)";
    statLabel3.textContent = "Requieren refuerzo";
  } else if (cfg.estadoConfig.tipo === "booleano") {
    statLabel2.textContent = cfg.estadoConfig.activoLabel + "s";
    statLabel3.textContent = cfg.estadoConfig.inactivoLabel + "s";
  } else {
    statLabel2.textContent = cfg.estadoConfig.activo;
    statLabel3.textContent = cfg.estadoConfig.inactivo;
  }
}

function textoBuscable(cfg, item) {
  const partes = Object.values(item).map((v) => String(v ?? ""));
  if (cfg.relaciones) {
    cfg.columnas.forEach((col) => {
      if (col.tipo === "relacion") {
        partes.push(obtenerTextoRelacion(col.modulo, item[col.key]));
      }
    });
  }
  return partes.join(" ").toLowerCase();
}

function renderTabla(cfg = MODULOS[vistaActual]) {
  if (!cfg) return;
  const lista = datosCache[cfg.endpoint] || [];
  const q = searchInput.value.trim().toLowerCase();
  const filtro = estadoFilter.value;

  const filtrados = lista.filter((item) => {
    const activo = esRegistroActivo(cfg, item);
    let pasaEstado = true;
    if (filtro === "ACTIVO" || filtro === "Aprobado") pasaEstado = activo;
    if (filtro === "INACTIVO" || filtro === "Refuerzo") pasaEstado = !activo;
    const pasaTexto = !q || textoBuscable(cfg, item).includes(q);
    return pasaEstado && pasaTexto;
  });

  tableHead.innerHTML = `
    <tr>
      ${cfg.columnas.map((col) => `<th>${escaparHtml(col.label)}</th>`).join("")}
      <th class="col-actions">Acciones</th>
    </tr>
  `;

  if (filtrados.length === 0) {
    tableBody.innerHTML = "";
    tableWrapper.classList.add("hidden");
    emptyState.classList.remove("hidden");
    return;
  }

  tableWrapper.classList.remove("hidden");
  emptyState.classList.add("hidden");

  tableBody.innerHTML = filtrados
    .map((item) => {
      const idSeguro = escaparHtml(item.id);
      const celdas = cfg.columnas.map((col) => renderCelda(cfg, col, item)).join("");
      return `
        <tr>
          ${celdas}
          <td class="col-actions" data-label="Acciones">
            <div class="row-actions">
              <button class="btn btn-ghost btn-sm" type="button" data-action="edit" data-id="${idSeguro}">Editar</button>
              <button class="btn btn-danger-ghost btn-sm" type="button" data-action="delete" data-id="${idSeguro}">Eliminar</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderCelda(cfg, col, item) {
  const label = escaparHtml(col.label);
  const idSeguro = escaparHtml(item.id);

  if (col.tipo === "id") {
    return `<td class="num-cell" data-label="${label}">#${idSeguro}</td>`;
  }
  if (col.tipo === "persona") {
    return `
      <td class="cell-stacked" data-label="${label}">
        <div class="cell-primary">${escaparHtml(item.nombres)} ${escaparHtml(item.apellidos)}</div>
        <div class="cell-sub">${escaparHtml(item[col.subKey] || "")}</div>
      </td>
    `;
  }
  if (col.tipo === "doble") {
    return `
      <td class="cell-stacked" data-label="${label}">
        <div class="cell-primary">${escaparHtml(item[col.key])}</div>
        <div class="cell-sub">${escaparHtml(item[col.subKey] || "")}</div>
      </td>
    `;
  }
  if (col.tipo === "relacion") {
    return `<td data-label="${label}">${escaparHtml(obtenerTextoRelacion(col.modulo, item[col.key]))}</td>`;
  }
  if (col.tipo === "estado") {
    const activo = esRegistroActivo(cfg, item);
    const texto = obtenerTextoEstado(cfg, item);
    return `
      <td data-label="${label}">
        <button
          class="badge-btn ${activo ? "badge-active" : "badge-inactive"}"
          type="button"
          data-action="toggle"
          data-id="${idSeguro}"
          title="Clic para cambiar estado"
        >${escaparHtml(texto)}</button>
      </td>
    `;
  }
  if (col.tipo === "nota") {
    const nota = Number(item.nota ?? 0);
    const aprobada = nota >= 3;
    return `
      <td data-label="${label}">
        <span class="badge-pill ${aprobada ? "badge-active" : "badge-inactive"}">${nota.toFixed(1)}</span>
      </td>
    `;
  }
  const clase = col.tipo === "num" ? ' class="num-cell"' : "";
  const val = item[col.key];
  const mostrar = val !== undefined && val !== null && String(val).trim() !== "" ? val : "—";
  return `<td${clase} data-label="${label}">${escaparHtml(mostrar)}</td>`;
}

function abrirModal(registro = null) {
  const cfg = MODULOS[vistaActual];
  if (!cfg) return;

  formError.classList.add("hidden");
  formError.textContent = "";
  idEnEdicion = registro ? registro.id : null;

  modalTitle.textContent = registro
    ? `Editar ${cfg.singular} #${registro.id}`
    : `Registrar ${cfg.singular}`;
  btnGuardar.textContent = registro ? "Guardar cambios" : "Guardar";

  dynamicFields.innerHTML = cfg.campos
    .map((campo) => renderCampoFormulario(campo, registro))
    .join("");

  crudModal.classList.remove("hidden");
  const primerInput = dynamicFields.querySelector("input, select, textarea");
  if (primerInput) primerInput.focus();
}

function renderCampoFormulario(campo, registro) {
  const valorActual = registro ? registro[campo.name] : "";
  const fullClass = campo.full ? " form-field-full" : "";
  const reqAttr = campo.required ? " required" : "";
  const minLenAttr = campo.minLength ? ` minlength="${campo.minLength}"` : "";
  const maxLenAttr = campo.maxLength ? ` maxlength="${campo.maxLength}"` : "";

  if (campo.type === "textarea") {
    const lenInicial = String(valorActual || "").length;
    return `
      <div class="form-field${fullClass}" data-field-wrap="${campo.name}">
        <div class="field-meta">
          <label for="f_${campo.name}">${escaparHtml(campo.label)}</label>
          ${campo.maxLength ? `<span id="cnt_${campo.name}" class="char-counter">${lenInicial} / ${campo.maxLength}</span>` : ""}
        </div>
        <textarea id="f_${campo.name}" name="${campo.name}" placeholder="${escaparHtml(campo.placeholder || "")}"${minLenAttr}${maxLenAttr}${reqAttr}>${escaparHtml(valorActual)}</textarea>
        <span id="err_${campo.name}" class="field-error-msg hidden"></span>
      </div>
    `;
  }

  if (campo.type === "select" || campo.type === "booleanSelect") {
    const opciones = campo.options
      .map((op) => {
        const seleccionado = registro
          ? String(valorActual) === String(op.value)
          : op.value === campo.options[0].value;
        return `<option value="${escaparHtml(op.value)}"${seleccionado ? " selected" : ""}>${escaparHtml(op.label)}</option>`;
      })
      .join("");

    return `
      <div class="form-field${fullClass}" data-field-wrap="${campo.name}">
        <label for="f_${campo.name}">${escaparHtml(campo.label)}</label>
        <select id="f_${campo.name}" name="${campo.name}"${reqAttr}>${opciones}</select>
        <span id="err_${campo.name}" class="field-error-msg hidden"></span>
      </div>
    `;
  }

  if (campo.type === "relation") {
    const listaRel = datosCache[campo.modulo] || [];
    const cfgRel = MODULOS[campo.modulo];
    const opciones = listaRel.length
      ? listaRel
          .map((item) => {
            const seleccionado = registro && String(valorActual) === String(item.id);
            const activo = cfgRel ? esRegistroActivo(cfgRel, item) : true;
            const sufijo = !activo
              ? ` (${cfgRel && cfgRel.estadoConfig ? obtenerTextoEstado(cfgRel, item) : "Inactivo"})`
              : "";
            const disabledAttr = !registro && !activo ? " disabled" : "";
            const texto = obtenerTextoRelacion(campo.modulo, item.id) + sufijo;
            return `<option value="${escaparHtml(item.id)}"${seleccionado ? " selected" : ""}${disabledAttr}>${escaparHtml(texto)}</option>`;
          })
          .join("")
      : `<option value="">Sin registros disponibles en ${escaparHtml(campo.modulo)}</option>`;

    return `
      <div class="form-field${fullClass}" data-field-wrap="${campo.name}">
        <label for="f_${campo.name}">${escaparHtml(campo.label)}</label>
        <select id="f_${campo.name}" name="${campo.name}"${reqAttr}>${opciones}</select>
        <span id="err_${campo.name}" class="field-error-msg hidden"></span>
      </div>
    `;
  }

  const minAttr = campo.min !== undefined ? ` min="${campo.min}"` : "";
  const maxAttr = campo.max !== undefined ? ` max="${campo.max}"` : "";
  const stepAttr = campo.step ? ` step="${campo.step}"` : "";
  let maxDateAttr = campo.maxDate ? ` max="${campo.maxDate}"` : "";
  if (campo.minAgeYears) {
    const limiteMinEdad = new Date();
    limiteMinEdad.setFullYear(limiteMinEdad.getFullYear() - campo.minAgeYears);
    maxDateAttr = ` max="${limiteMinEdad.toISOString().slice(0, 10)}"`;
  } else if (campo.maxToday) {
    maxDateAttr = ` max="${new Date().toISOString().slice(0, 10)}"`;
  }
  let minDateAttr = campo.minDate ? ` min="${campo.minDate}"` : "";
  if (campo.maxAgeYears) {
    const limiteMaxEdad = new Date();
    limiteMaxEdad.setFullYear(limiteMaxEdad.getFullYear() - campo.maxAgeYears);
    minDateAttr = ` min="${limiteMaxEdad.toISOString().slice(0, 10)}"`;
  }
  const lenInicial = String(valorActual || "").length;

  return `
    <div class="form-field${fullClass}" data-field-wrap="${campo.name}">
      <div class="field-meta">
        <label for="f_${campo.name}">${escaparHtml(campo.label)}</label>
        ${campo.maxLength ? `<span id="cnt_${campo.name}" class="char-counter">${lenInicial} / ${campo.maxLength}</span>` : ""}
      </div>
      <input
        id="f_${campo.name}"
        name="${campo.name}"
        type="${campo.type}"
        value="${escaparHtml(valorActual)}"
        placeholder="${escaparHtml(campo.placeholder || "")}"${minLenAttr}${maxLenAttr}${minAttr}${maxAttr}${stepAttr}${minDateAttr}${maxDateAttr}${reqAttr}
      >
      <span id="err_${campo.name}" class="field-error-msg hidden"></span>
    </div>
  `;
}

function cerrarModal() {
  crudModal.classList.add("hidden");
  idEnEdicion = null;
}

function mostrarErrorFormulario(mensaje) {
  formError.textContent = mensaje;
  formError.classList.remove("hidden");
}

function marcarErrorCampo(name, mensaje) {
  const wrap = dynamicFields.querySelector(`[data-field-wrap="${name}"]`);
  const errEl = document.getElementById(`err_${name}`);
  if (wrap) wrap.classList.add("has-error");
  if (errEl) {
    errEl.textContent = mensaje;
    errEl.classList.remove("hidden");
  }
}

function limpiarErrorCampo(name) {
  const wrap = dynamicFields.querySelector(`[data-field-wrap="${name}"]`);
  const errEl = document.getElementById(`err_${name}`);
  if (wrap) wrap.classList.remove("has-error");
  if (errEl) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
  }
}

function validarCampoIndividual(campo) {
  const el = document.getElementById(`f_${campo.name}`);
  const nombreLimpio = campo.label.replace(" *", "");
  const valorTexto = el.value.replace(/\s+/g, " ").trim();
  const hoyIso = new Date().toISOString().slice(0, 10);

  if (campo.required && !valorTexto) {
    return { value: null, error: `El campo "${nombreLimpio}" es obligatorio.` };
  }

  if (campo.type === "booleanSelect") {
    return { value: valorTexto === "true", error: null };
  }

  if (campo.type === "number") {
    if (!valorTexto) return { value: "", error: null };
    const num = Number(valorTexto);
    if (Number.isNaN(num)) {
      return { value: null, error: "Debe ser numérico." };
    }
    if (campo.integer && !Number.isInteger(num)) {
      return { value: null, error: "Debe ser un número entero." };
    }
    if (campo.min !== undefined && num < campo.min) {
      return { value: null, error: `Mínimo permitido: ${campo.min}.` };
    }
    if (campo.max !== undefined && num > campo.max) {
      return { value: null, error: `Máximo permitido: ${campo.max}.` };
    }
    return { value: num, error: null };
  }

  if (campo.type === "relation") {
    if (!valorTexto) {
      return { value: null, error: "No hay opciones válidas disponibles." };
    }
    return { value: /^\d+$/.test(valorTexto) ? Number(valorTexto) : valorTexto, error: null };
  }

  if (campo.type === "date") {
    if (valorTexto) {
      if (campo.maxAgeYears) {
        const limiteMax = new Date();
        limiteMax.setFullYear(limiteMax.getFullYear() - campo.maxAgeYears);
        const limiteMaxIso = limiteMax.toISOString().slice(0, 10);
        if (valorTexto < limiteMaxIso) {
          return { value: null, error: `La edad máxima permitida es de ${campo.maxAgeYears} años.` };
        }
      } else if (campo.minDate && valorTexto < campo.minDate) {
        return { value: null, error: `No puede ser anterior a ${campo.minDate}.` };
      }

      if (campo.minAgeYears) {
        const limiteMin = new Date();
        limiteMin.setFullYear(limiteMin.getFullYear() - campo.minAgeYears);
        const limiteMinIso = limiteMin.toISOString().slice(0, 10);
        if (valorTexto > limiteMinIso) {
          return { value: null, error: `Debe tener al menos ${campo.minAgeYears} años.` };
        }
      } else if (campo.maxToday && valorTexto > hoyIso) {
        return { value: null, error: "La fecha no puede ser futura." };
      }

      if (campo.maxDate && valorTexto > campo.maxDate) {
        return { value: null, error: `No puede superar ${campo.maxDate}.` };
      }
    }
    return { value: valorTexto, error: null };
  }

  if (valorTexto) {
    if (campo.minLength && valorTexto.length < campo.minLength) {
      return { value: null, error: `Mínimo ${campo.minLength} caracteres.` };
    }
    if (campo.maxLength && valorTexto.length > campo.maxLength) {
      return { value: null, error: `Máximo ${campo.maxLength} caracteres.` };
    }
    if (campo.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorTexto)) {
      return { value: null, error: "Ingresa un correo válido (ejemplo@dominio.com)." };
    }
    if (campo.pattern && !campo.pattern.test(valorTexto)) {
      return { value: null, error: `Formato inválido (${campo.patternMsg || "revisa el valor"}).` };
    }
    if (campo.name === "telefono" && valorTexto.replace(/\D/g, "").length < 7) {
      return { value: null, error: "Debe tener al menos 7 dígitos." };
    }
  }

  return { value: valorTexto, error: null };
}

function construirPayload(cfg) {
  const payload = {};
  const errores = [];
  let requeridosEditables = 0;
  let requeridosVacios = 0;

  for (const campo of cfg.campos) {
    const el = document.getElementById(`f_${campo.name}`);
    const esEditable = campo.type !== "select" && campo.type !== "booleanSelect" && campo.type !== "relation";
    if (campo.required && esEditable) {
      requeridosEditables++;
      if (!el.value.trim()) requeridosVacios++;
    }

    const { value, error } = validarCampoIndividual(campo);
    if (error) {
      marcarErrorCampo(campo.name, error);
      errores.push(campo.name);
    } else {
      limpiarErrorCampo(campo.name);
      payload[campo.name] = value;
    }
  }

  return {
    payload,
    errores,
    todosVacios: requeridosEditables > 0 && requeridosVacios === requeridosEditables,
  };
}

async function validarReglasDeNegocio(cfg, payload, editando) {
  const listaActual = datosCache[cfg.endpoint] || [];

  if (payload.documento) {
    const docRepetido = listaActual.some(
      (item) =>
        String(item.documento).toLowerCase() === payload.documento.toLowerCase() &&
        String(item.id) !== String(idEnEdicion)
    );
    if (docRepetido) {
      return { field: "documento", message: `Ya existe un registro con el documento ${payload.documento}.` };
    }
  }

  if (payload.correo) {
    const correoRepetido = listaActual.some(
      (item) =>
        String(item.correo || "").toLowerCase() === payload.correo.toLowerCase() &&
        String(item.id) !== String(idEnEdicion)
    );
    if (correoRepetido) {
      return { field: "correo", message: `Ya existe un registro con el correo ${payload.correo}.` };
    }
  }

  if (cfg.endpoint === "programas" && payload.codigo) {
    const codigoRepetido = listaActual.some(
      (item) =>
        String(item.codigo || "").toLowerCase() === payload.codigo.toLowerCase() &&
        String(item.id) !== String(idEnEdicion)
    );
    if (codigoRepetido) {
      return { field: "codigo", message: `Ya existe un programa con el código ${payload.codigo}.` };
    }
  }

  if (cfg.endpoint === "cursos") {
    const nombreCursoRepetido = listaActual.some(
      (item) =>
        String(item.nombre || "").toLowerCase() === payload.nombre.toLowerCase() &&
        String(item.id) !== String(idEnEdicion)
    );
    if (nombreCursoRepetido) {
      return { field: "nombre", message: `Ya existe un curso llamado "${payload.nombre}".` };
    }
    const instructor = (datosCache.instructores || []).find(
      (i) => String(i.id) === String(payload.instructorId)
    );
    if (!editando && instructor && instructor.estado !== true) {
      return { field: "instructorId", message: "No se puede asignar un curso a un profesor que está Inactivo." };
    }
  }

  if (cfg.endpoint === "matriculas") {
    const estudiante = (datosCache.aprendices || []).find(
      (a) => String(a.id) === String(payload.aprendizId)
    );
    const curso = (datosCache.cursos || []).find(
      (c) => String(c.id) === String(payload.cursoId)
    );
    if (!editando && estudiante && estudiante.estado !== "Activo") {
      return { field: "aprendizId", message: "No se puede matricular a un estudiante que está Inactivo." };
    }
    if (!editando && curso && curso.estado !== "Disponible") {
      return { field: "cursoId", message: "No se puede matricular en un curso que figura como No disponible." };
    }
    const matriculaDuplicada = listaActual.some(
      (m) =>
        String(m.aprendizId) === String(payload.aprendizId) &&
        String(m.cursoId) === String(payload.cursoId) &&
        m.estado === "Matriculado" &&
        payload.estado === "Matriculado" &&
        String(m.id) !== String(idEnEdicion)
    );
    if (matriculaDuplicada) {
      return { field: "cursoId", message: "Este estudiante ya tiene una matrícula activa en el curso seleccionado." };
    }
  }

  if (cfg.endpoint === "calificaciones") {
    const matricula = (datosCache.matriculas || []).find(
      (m) => String(m.id) === String(payload.matriculaId)
    );
    if (!editando && matricula && matricula.estado !== "Matriculado") {
      return { field: "matriculaId", message: "No se puede registrar una calificación sobre una matrícula en estado Retirado." };
    }
    const califDuplicada = listaActual.some(
      (c) =>
        String(c.matriculaId) === String(payload.matriculaId) &&
        String(c.fecha) === String(payload.fecha) &&
        String(c.id) !== String(idEnEdicion)
    );
    if (califDuplicada) {
      return { field: "fecha", message: "Ya existe una calificación registrada para esta matrícula en esa misma fecha." };
    }
  }

  return null;
}

async function guardarRegistro(event) {
  event.preventDefault();
  formError.classList.add("hidden");
  const cfg = MODULOS[vistaActual];
  if (!cfg) return;

  const { payload, errores, todosVacios } = construirPayload(cfg);
  if (errores.length > 0) {
    mostrarErrorFormulario(
      todosVacios
        ? "No has rellenado ningún campo obligatorio. Completa los campos marcados en rojo."
        : `Revisa los ${errores.length} campo(s) marcados en rojo antes de continuar.`
    );
    const primerInvalido = document.getElementById(`f_${errores[0]}`);
    if (primerInvalido) primerInvalido.focus();
    return;
  }

  const editando = idEnEdicion !== null;
  const errorNegocio = await validarReglasDeNegocio(cfg, payload, editando);
  if (errorNegocio) {
    if (errorNegocio.field) {
      marcarErrorCampo(errorNegocio.field, errorNegocio.message);
      const campoEl = document.getElementById(`f_${errorNegocio.field}`);
      if (campoEl) campoEl.focus();
    }
    mostrarErrorFormulario(errorNegocio.message);
    return;
  }

  try {
    btnGuardar.disabled = true;
    const { status } = editando
      ? await actualizarRegistro(cfg.endpoint, idEnEdicion, payload)
      : await crearRegistro(cfg.endpoint, payload);

    cerrarModal();
    const codigoTexto = status === 201 ? "201 Created" : `${status} OK`;
    mostrarAviso(
      editando
        ? `Registro actualizado correctamente (${codigoTexto}).`
        : `Registro guardado correctamente (${codigoTexto}).`
    );
    await cargarModulo(vistaActual);
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      mostrarErrorFormulario("El registro ya no existe en el servidor (404 Not Found).");
    } else {
      mostrarErrorFormulario(err.message || "Error al guardar la información.");
    }
  } finally {
    btnGuardar.disabled = false;
  }
}

async function cambiarEstado(id) {
  const cfg = MODULOS[vistaActual];
  if (!cfg || !cfg.estadoConfig) return;

  const lista = datosCache[cfg.endpoint] || [];
  const item = lista.find((r) => String(r.id) === String(id));
  if (!item) return;

  const nuevoEstado =
    cfg.estadoConfig.tipo === "booleano"
      ? !item.estado
      : item.estado === cfg.estadoConfig.activo
        ? cfg.estadoConfig.inactivo
        : cfg.estadoConfig.activo;

  try {
    const { status } = await actualizarParcial(cfg.endpoint, id, { estado: nuevoEstado });
    mostrarAviso(`Estado actualizado (${status} OK).`);
    await cargarModulo(vistaActual);
  } catch (err) {
    mostrarAviso(
      err instanceof HttpError && err.status === 404
        ? "No se encontró el registro (404 Not Found)."
        : err.message,
      true
    );
  }
}

async function verificarDependenciasAntesDeEliminar(endpoint, id) {
  if (endpoint === "aprendices") {
    const { data: matriculas } = await obtenerRegistros("matriculas");
    const asociadas = (matriculas || []).filter((m) => String(m.aprendizId) === String(id));
    if (asociadas.length > 0) {
      return `No se puede eliminar este estudiante porque tiene ${asociadas.length} matrícula(s) asociada(s).`;
    }
  }

  if (endpoint === "instructores") {
    const { data: cursos } = await obtenerRegistros("cursos");
    const asociados = (cursos || []).filter((c) => String(c.instructorId) === String(id));
    if (asociados.length > 0) {
      return `No se puede eliminar este profesor porque está asignado a ${asociados.length} curso(s).`;
    }
  }

  if (endpoint === "cursos") {
    const { data: matriculas } = await obtenerRegistros("matriculas");
    const asociadas = (matriculas || []).filter((m) => String(m.cursoId) === String(id));
    if (asociadas.length > 0) {
      return `No se puede eliminar este curso porque tiene ${asociadas.length} matrícula(s) registrada(s).`;
    }
  }

  if (endpoint === "matriculas") {
    const { data: calificaciones } = await obtenerRegistros("calificaciones");
    const asociadas = (calificaciones || []).filter((c) => String(c.matriculaId) === String(id));
    if (asociadas.length > 0) {
      return `No se puede eliminar esta matrícula porque tiene ${asociadas.length} calificación(es) registrada(s).`;
    }
  }

  return null;
}

function pedirConfirmacion(mensaje) {
  return new Promise((resolve) => {
    confirmMessage.textContent = mensaje;
    confirmModal.classList.remove("hidden");
    btnCancelarConfirm.focus();

    const finalizar = (aceptado) => {
      confirmModal.classList.add("hidden");
      btnAceptarConfirm.removeEventListener("click", onAceptar);
      btnCancelarConfirm.removeEventListener("click", onCancelar);
      btnCerrarConfirm.removeEventListener("click", onCancelar);
      confirmModal.removeEventListener("click", onFondo);
      document.removeEventListener("keydown", onEsc);
      resolve(aceptado);
    };

    const onAceptar = () => finalizar(true);
    const onCancelar = () => finalizar(false);
    const onFondo = (e) => {
      if (e.target === confirmModal) finalizar(false);
    };
    const onEsc = (e) => {
      if (e.key === "Escape") finalizar(false);
    };

    btnAceptarConfirm.addEventListener("click", onAceptar);
    btnCancelarConfirm.addEventListener("click", onCancelar);
    btnCerrarConfirm.addEventListener("click", onCancelar);
    confirmModal.addEventListener("click", onFondo);
    document.addEventListener("keydown", onEsc);
  });
}

async function eliminarRegistro(id) {
  const cfg = MODULOS[vistaActual];
  if (!cfg) return;

  try {
    const bloqueo = await verificarDependenciasAntesDeEliminar(cfg.endpoint, id);
    if (bloqueo) {
      mostrarAviso(bloqueo, true);
      return;
    }
  } catch (err) {
    mostrarAviso(err.message || "No se pudo validar las relaciones antes de eliminar.", true);
    return;
  }

  const confirmado = await pedirConfirmacion(`¿Deseas eliminar este ${cfg.singular} (#${id})? Esta acción no se puede deshacer.`);
  if (!confirmado) {
    return;
  }

  try {
    const { status } = await eliminarRegistroApi(cfg.endpoint, id);
    mostrarAviso(`Registro eliminado correctamente (${status} OK).`);
    await cargarModulo(vistaActual);
  } catch (err) {
    mostrarAviso(
      err instanceof HttpError && err.status === 404
        ? "El registro ya fue eliminado o no existe (404 Not Found)."
        : err.message,
      true
    );
  }
}

async function probarRecursoInexistente() {
  const cfg = MODULOS[vistaActual];
  if (!cfg) return;

  try {
    await obtenerPorId(cfg.endpoint, "999999");
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      mostrarAviso(`Prueba controlada 404 Not Found: el ID 999999 no existe en /${cfg.endpoint}.`, true);
      return;
    }
    mostrarAviso(err.message || "Error inesperado en la prueba.", true);
  }
}

// Eventos menú izquierdo
btnMenu.addEventListener("click", () => {
  if (sideMenu.classList.contains("open")) {
    cerrarMenu();
  } else {
    abrirMenu();
  }
});
btnCerrarMenu.addEventListener("click", cerrarMenu);
menuBackdrop.addEventListener("click", cerrarMenu);

sideNav.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-view]");
  if (!btn) return;
  cerrarMenu();
  if (btn.dataset.view === "inicio") {
    cargarInicio();
  } else {
    cargarModulo(btn.dataset.view);
  }
});

// Eventos tarjetas de Inicio
homeGrid.addEventListener("click", (e) => {
  const btnVer = e.target.closest("button[data-open-module]");
  if (btnVer) {
    cargarModulo(btnVer.dataset.openModule);
    return;
  }
  const btnReg = e.target.closest("button[data-new-module]");
  if (btnReg) {
    cargarModulo(btnReg.dataset.newModule, true);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!crudModal.classList.contains("hidden")) cerrarModal();
    if (sideMenu.classList.contains("open")) cerrarMenu();
  }
});

// Eventos generales
btnVolverInicio.addEventListener("click", cargarInicio);
btnNuevo.addEventListener("click", () => abrirModal());
btnCerrarModal.addEventListener("click", cerrarModal);
btnCancelar.addEventListener("click", cerrarModal);

crudForm.addEventListener("submit", guardarRegistro);

// Validación en vivo al salir del campo (focusout), contador de caracteres y corrección al escribir
dynamicFields.addEventListener("focusout", (e) => {
  const cfg = MODULOS[vistaActual];
  if (!cfg || !e.target.name) return;
  const campo = cfg.campos.find((c) => c.name === e.target.name);
  if (!campo) return;
  const { error } = validarCampoIndividual(campo);
  if (error) {
    marcarErrorCampo(campo.name, error);
  } else {
    limpiarErrorCampo(campo.name);
  }
});

const validarAlEscribir = (e) => {
  const cfg = MODULOS[vistaActual];
  if (!cfg || !e.target.name) return;

  const counterEl = document.getElementById(`cnt_${e.target.name}`);
  const campo = cfg.campos.find((c) => c.name === e.target.name);
  if (counterEl && campo && campo.maxLength) {
    counterEl.textContent = `${e.target.value.length} / ${campo.maxLength}`;
  }

  const wrap = dynamicFields.querySelector(`[data-field-wrap="${e.target.name}"]`);
  if (!wrap || !wrap.classList.contains("has-error") || !campo) return;
  const { error } = validarCampoIndividual(campo);
  if (error) {
    marcarErrorCampo(campo.name, error);
  } else {
    limpiarErrorCampo(campo.name);
  }
};
dynamicFields.addEventListener("input", validarAlEscribir);
dynamicFields.addEventListener("change", validarAlEscribir);
searchInput.addEventListener("input", () => renderTabla());
estadoFilter.addEventListener("change", () => renderTabla());
btnRefrescar.addEventListener("click", () => cargarModulo(vistaActual));
btnPrueba404.addEventListener("click", probarRecursoInexistente);

tableBody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const id = btn.dataset.id;
  const accion = btn.dataset.action;
  const lista = datosCache[MODULOS[vistaActual].endpoint] || [];

  if (accion === "edit") {
    const registro = lista.find((item) => String(item.id) === String(id));
    if (registro) abrirModal(registro);
  } else if (accion === "delete") {
    eliminarRegistro(id);
  } else if (accion === "toggle") {
    cambiarEstado(id);
  }
});

// Arranca respetando la ruta en la URL (#aprendices, #cursos, etc.) o el Panel Principal
function iniciarDesdeUrl() {
  const hash = window.location.hash.replace("#", "").trim();
  if (hash && MODULOS[hash]) {
    cargarModulo(hash);
  } else {
    cargarInicio();
  }
}

window.addEventListener("hashchange", iniciarDesdeUrl);
iniciarDesdeUrl();
