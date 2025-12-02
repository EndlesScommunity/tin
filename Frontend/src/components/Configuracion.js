// Configuracion.js
import React, { useEffect, useState } from "react";
import { getConfiguracion, createConfiguracion, updateConfiguracion } from "../services/api";

function Configuracion() {
  const [config, setConfig] = useState([]);
  const [nuevoParam, setNuevoParam] = useState({ parametro: "", valor: "" });

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    const data = await getConfiguracion();
    setConfig(data);
  };

  const handleCreate = async () => {
    if (!nuevoParam.parametro) return;
    await createConfiguracion(nuevoParam);
    setNuevoParam({ parametro: "", valor: "" });
    fetchConfig();
  };

  const handleUpdate = async (id, valor) => {
    await updateConfiguracion(id, { valor });
    fetchConfig();
  };

  return (
    <div>
      <h2>Configuración Global</h2>
      <ul>
        {config.map((item) => (
          <li key={item.id}>
            {item.parametro}:{" "}
            <input
              type="text"
              value={item.valor}
              onChange={(e) => handleUpdate(item.id, e.target.value)}
            />
          </li>
        ))}
      </ul>
      <h3>Agregar nuevo parámetro</h3>
      <input
        type="text"
        placeholder="Parámetro"
        value={nuevoParam.parametro}
        onChange={(e) => setNuevoParam({ ...nuevoParam, parametro: e.target.value })}
      />
      <input
        type="text"
        placeholder="Valor"
        value={nuevoParam.valor}
        onChange={(e) => setNuevoParam({ ...nuevoParam, valor: e.target.value })}
      />
      <button onClick={handleCreate}>Agregar</button>
    </div>
  );
}

export default Configuracion;
