export const API_BASE =
  window.location.port === "5500" || window.location.protocol === "file:"
    ? "http://localhost:3000"
    : "";

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);

  if (res.status === 404) {
    throw new HttpError(404, `Recurso no encontrado en ${path} (404 Not Found).`);
  }

  if (!res.ok) {
    throw new HttpError(res.status, `Error HTTP ${res.status} al consultar ${path}.`);
  }

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  return { status: res.status, data };
}

export function obtenerRegistros(endpoint) {
  return request(`/${endpoint}`);
}

export function obtenerPorId(endpoint, id) {
  return request(`/${endpoint}/${encodeURIComponent(id)}`);
}

export function crearRegistro(endpoint, payload) {
  return request(`/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function actualizarRegistro(endpoint, id, payload) {
  return request(`/${endpoint}/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function actualizarParcial(endpoint, id, payload) {
  return request(`/${endpoint}/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function eliminarRegistroApi(endpoint, id) {
  return request(`/${endpoint}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
