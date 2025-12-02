// client/src/services/api.js
const BASE_URL = "http://localhost:5000";

// ----------------------
// CONFIGURACION
// ----------------------
export const getConfiguracion = async () => {
  const res = await fetch(`${BASE_URL}/configuracion`);
  return res.json();
};

export const createConfiguracion = async (data) => {
  const res = await fetch(`${BASE_URL}/configuracion`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateConfiguracion = async (id, data) => {
  const res = await fetch(`${BASE_URL}/configuracion/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// ----------------------
// JUEGOS
// ----------------------
export const getJuegos = async () => {
  const res = await fetch(`${BASE_URL}/juegos`);
  return res.json();
};

export const createJuego = async (data) => {
  const res = await fetch(`${BASE_URL}/juegos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateJuego = async (id, data) => {
  const res = await fetch(`${BASE_URL}/juegos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// ----------------------
// PREGUNTAS
// ----------------------
// obtener preguntas por juegoId (asume backend expone /preguntas?juegoId=xxx o /preguntas/:juegoId)
// Intentamos primero por query param y si falla, por ruta con juegoId
export const getPreguntasByJuego = async (juegoId) => {
  // intenta query param
  let res = await fetch(`${BASE_URL}/preguntas?juegoId=${encodeURIComponent(juegoId)}`);
  if (res.status === 404) {
    // fallback a ruta por segmento (si tu backend usa /preguntas/:juego)
    res = await fetch(`${BASE_URL}/preguntas/${encodeURIComponent(juegoId)}`);
  }
  return res.json();
};

export const createPregunta = async (data) => {
  const res = await fetch(`${BASE_URL}/preguntas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updatePregunta = async (id, data) => {
  const res = await fetch(`${BASE_URL}/preguntas/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// ----------------------
// RESULTADOS
// ----------------------
export const getResultadosByJuego = async (juegoId) => {
  // intenta query param
  let res = await fetch(`${BASE_URL}/resultados?juegoId=${encodeURIComponent(juegoId)}`);
  if (res.status === 404) {
    // fallback a ruta por segmento (si tu backend usa /resultados/:juego)
    res = await fetch(`${BASE_URL}/resultados/${encodeURIComponent(juegoId)}`);
  }
  return res.json();
};

export const createResultado = async (data) => {
  const res = await fetch(`${BASE_URL}/resultados`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};
