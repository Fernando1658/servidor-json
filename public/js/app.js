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
      { name: "documento", label: "Documento *", type: "text", required: true, full: true, placeholder: "Ej. 1004567890" },
      { name: "nombres", label: "Nombres *", type: "text", required: true, placeholder: "Ej. Laura Sofía" },
      { name: "apellidos", label: "Apellidos *", type: "text", required: true, placeholder: "Ej. Vargas Rojas" },
      { name: "correo", label: "Correo electrónico *", type: "email", required: true, full: true, placeholder: "correo@ejemplo.com" },
      { name: "estado", label: "Estado *", type: "select", required: true, options: [
        { value: "Activo", label: "Activo" },
        { value: "Inactivo", label: "Inactivo" },
      ]},
      { name: "telefono", label: "Teléfono", type: "tel", placeholder: "Ej. 3001234567" },
      { name: "ciudad", label: "Ciudad", type: "text", placeholder: "Ej. Neiva" },
      { name: "fechaNacimiento", label: "Fecha de nacimiento", type: "date" },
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
      { name: "documento", label: "Documento *", type: "text", required: true, full: true, placeholder: "Ej. 12345678" },
      { name: "nombres", label: "Nombres *", type: "text", required: true, placeholder: "Ej. Carlos" },
      { name: "apellidos", label: "Apellidos *", type: "text", required: true, placeholder: "Ej. Ramírez" },
      { name: "correo", label: "Correo electrónico *", type: "email", required: true, full: true, placeholder: "profesor@ejemplo.com" },
      { name: "especialidad", label: "Especialidad *", type: "text", required: true, placeholder: "Ej. Desarrollo de Software" },
      { name: "estado", label: "Estado *", type: "booleanSelect", required: true, options: [
        { value: "true", label: "Activo" },
        { value: "false", label: "Inactivo" },
      ]},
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
      { name: "nombre", label: "Nombre del programa *", type: "text", required: true, full: true, placeholder: "Ej. Análisis y Desarrollo de Software" },
      { name: "codigo", label: "Código *", type: "text", required: true, placeholder: "Ej. ADSO" },
      { name: "nivel", label: "Nivel *", type: "select", required: true, options: [
        { value: "Técnico", label: "Técnico" },
        { value: "Tecnólogo", label: "Tecnólogo" },
        { value: "Especialización", label: "Especialización" },
      ]},
      { name: "duracion", label: "Duración (meses) *", type: "number", required: true, min: 1, placeholder: "Ej. 24" },
      { name: "estado", label: "Estado *", type: "booleanSelect", required: true, options: [
        { value: "true", label: "Activo" },
        { value: "false", label: "Inactivo" },
      ]},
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
      { name: "nombre", label: "Nombre del curso *", type: "text", required: true, full: true, placeholder: "Ej. Fundamentos de Java" },
      { name: "descripcion", label: "Descripción *", type: "textarea", required: true, full: true, placeholder: "Describe brevemente el curso..." },
      { name: "horas", label: "Horas *", type: "number", required: true, min: 1, placeholder: "Ej. 60" },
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
      { name: "fechaMatricula", label: "Fecha de matrícula *", type: "date", required: true },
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
      { name: "fecha", label: "Fecha *", type: "date", required: true },
      { name: "observacion", label: "Observación", type: "text", full: true, placeholder: "Ej. Excelente desempeño" },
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

  pageTitle.textContent = "Panel Principal";
  pageSubtitle.textContent = "Selecciona el formulario que deseas gestionar";
  btnVolverInicio.classList.add("hidden");
  btnNuevo.classList.add("hidden");

  homeView.classList.remove("hidden");
  crudView.classList.add("hidden");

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

  pageTitle.textContent = cfg.titulo;
  pageSubtitle.textContent = cfg.subtitulo;
  btnVolverInicio.classList.remove("hidden");
  btnNuevo.classList.remove("hidden");
  btnNuevo.textContent = `+ Nuevo ${cfg.singular}`;

  homeView.classList.add("hidden");
  crudView.classList.remove("hidden");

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

    actualizarResumen(cfg);
    renderTabla(cfg);
    if (abrirFormularioAlEntrar) {
      abrirModal();
    }
  } catch (err) {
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
  return `<td${clase} data-label="${label}">${escaparHtml(item[col.key] || "—")}</td>`;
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

  if (campo.type === "textarea") {
    return `
      <div class="form-field${fullClass}">
        <label for="f_${campo.name}">${escaparHtml(campo.label)}</label>
        <textarea id="f_${campo.name}" name="${campo.name}" placeholder="${escaparHtml(campo.placeholder || "")}"${reqAttr}>${escaparHtml(valorActual)}</textarea>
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
      <div class="form-field${fullClass}">
        <label for="f_${campo.name}">${escaparHtml(campo.label)}</label>
        <select id="f_${campo.name}" name="${campo.name}"${reqAttr}>${opciones}</select>
      </div>
    `;
  }

  if (campo.type === "relation") {
    const listaRel = datosCache[campo.modulo] || [];
    const opciones = listaRel
      .map((item) => {
        const seleccionado = registro && String(valorActual) === String(item.id);
        const texto = obtenerTextoRelacion(campo.modulo, item.id);
        return `<option value="${escaparHtml(item.id)}"${seleccionado ? " selected" : ""}>${escaparHtml(texto)}</option>`;
      })
      .join("");

    return `
      <div class="form-field${fullClass}">
        <label for="f_${campo.name}">${escaparHtml(campo.label)}</label>
        <select id="f_${campo.name}" name="${campo.name}"${reqAttr}>${opciones}</select>
      </div>
    `;
  }

  const minAttr = campo.min !== undefined ? ` min="${campo.min}"` : "";
  const maxAttr = campo.max !== undefined ? ` max="${campo.max}"` : "";
  const stepAttr = campo.step ? ` step="${campo.step}"` : "";

  return `
    <div class="form-field${fullClass}">
      <label for="f_${campo.name}">${escaparHtml(campo.label)}</label>
      <input
        id="f_${campo.name}"
        name="${campo.name}"
        type="${campo.type}"
        value="${escaparHtml(valorActual)}"
        placeholder="${escaparHtml(campo.placeholder || "")}"${minAttr}${maxAttr}${stepAttr}${reqAttr}
      >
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

function construirPayload(cfg) {
  const payload = {};
  for (const campo of cfg.campos) {
    const el = document.getElementById(`f_${campo.name}`);
    const valorTexto = el.value.trim();

    if (campo.required && !valorTexto) {
      throw new Error(`El campo "${campo.label.replace(" *", "")}" es obligatorio.`);
    }

    if (campo.type === "booleanSelect") {
      payload[campo.name] = valorTexto === "true";
    } else if (campo.type === "number") {
      const num = Number(valorTexto);
      if (Number.isNaN(num)) {
        throw new Error(`El campo "${campo.label.replace(" *", "")}" debe ser numérico.`);
      }
      if (campo.min !== undefined && num < campo.min) {
        throw new Error(`El campo "${campo.label.replace(" *", "")}" debe ser mínimo ${campo.min}.`);
      }
      if (campo.max !== undefined && num > campo.max) {
        throw new Error(`El campo "${campo.label.replace(" *", "")}" debe ser máximo ${campo.max}.`);
      }
      payload[campo.name] = num;
    } else if (campo.type === "relation") {
      payload[campo.name] = /^\d+$/.test(valorTexto) ? Number(valorTexto) : valorTexto;
    } else {
      payload[campo.name] = valorTexto;
    }
  }
  return payload;
}

async function guardarRegistro(event) {
  event.preventDefault();
  formError.classList.add("hidden");
  const cfg = MODULOS[vistaActual];
  if (!cfg) return;

  let payload;
  try {
    payload = construirPayload(cfg);
  } catch (err) {
    mostrarErrorFormulario(err.message);
    return;
  }

  if (payload.documento) {
    const lista = datosCache[cfg.endpoint] || [];
    const repetido = lista.some(
      (item) =>
        String(item.documento).toLowerCase() === payload.documento.toLowerCase() &&
        String(item.id) !== String(idEnEdicion)
    );
    if (repetido) {
      mostrarErrorFormulario(`Ya existe un registro con el documento ${payload.documento}.`);
      return;
    }
  }

  const editando = idEnEdicion !== null;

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

async function eliminarRegistro(id) {
  const cfg = MODULOS[vistaActual];
  if (!cfg) return;
  if (!window.confirm(`¿Deseas eliminar este ${cfg.singular} (#${id})?`)) {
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
crudModal.addEventListener("click", (e) => {
  if (e.target === crudModal) cerrarModal();
});

crudForm.addEventListener("submit", guardarRegistro);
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

// Arranca mostrando el Index / Panel Principal con todos los formularios
cargarInicio();
