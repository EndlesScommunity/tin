// Juegos.js
import React, { useEffect, useState } from "react";
import { getJuegos, createJuego, updateJuego } from "../services/api";

function Juegos() {
  const [juegos, setJuegos] = useState([]);
  const [nuevoJuego, setNuevoJuego] = useState({ nombre: "", tipo: "", dificultad: 1, descripcion: "" });

  useEffect(() => {
    fetchJuegos();
  }, []);

  const fetchJuegos = async () => {
    const data = await getJuegos();
    setJuegos(data);
  };

  const handleCreate = async () => {
    if (!nuevoJuego.nombre) return;
    await createJuego(nuevoJuego);
    setNuevoJuego({ nombre: "", tipo: "", dificultad: 1, descripcion: "" });
    fetchJuegos();
  };

  const handleUpdate = async (id, campo, valor) => {
    await updateJuego(id, { [campo]: valor });
    fetchJuegos();
  };

  return (
    <div>
      <h2>Juegos</h2>
      <ul>
        {juegos.map((j) => (
          <li key={j.id}>
            Nombre: <input value={j.nombre} onChange={(e) => handleUpdate(j.id, "nombre", e.target.value)} /> |{" "}
            Tipo: <input value={j.tipo} onChange={(e) => handleUpdate(j.id, "tipo", e.target.value)} /> |{" "}
            Dificultad: <input type="number" value={j.dificultad} onChange={(e) => handleUpdate(j.id, "dificultad", e.target.value)} /> |{" "}
            Descripción: <input value={j.descripcion} onChange={(e) => handleUpdate(j.id, "descripcion", e.target.value)} />
          </li>
        ))}
      </ul>
      <h3>Agregar nuevo juego</h3>
      <input placeholder="Nombre" value={nuevoJuego.nombre} onChange={(e) => setNuevoJuego({ ...nuevoJuego, nombre: e.target.value })} />
      <input placeholder="Tipo" value={nuevoJuego.tipo} onChange={(e) => setNuevoJuego({ ...nuevoJuego, tipo: e.target.value })} />
      <input type="number" placeholder="Dificultad" value={nuevoJuego.dificultad} onChange={(e) => setNuevoJuego({ ...nuevoJuego, dificultad: e.target.value })} />
      <input placeholder="Descripción" value={nuevoJuego.descripcion} onChange={(e) => setNuevoJuego({ ...nuevoJuego, descripcion: e.target.value })} />
      <button onClick={handleCreate}>Agregar</button>
    </div>
  );
}

export default Juegos;
