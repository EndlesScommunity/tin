import React, { useState } from 'react';
import Juegos from "./components/Juegos";
import Preguntas from "./components/Preguntas";
import Resultados from "./components/Resultados";
import Configuracion from "./components/Configuracion";

function App() {
  const [pantalla, setPantalla] = useState("juegos");
  const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);

  return (
    <div>
      {pantalla === "juegos" && (
        <Juegos 
          setPantalla={setPantalla} 
          setJuegoSeleccionado={setJuegoSeleccionado}
        />
      )}

      {pantalla === "preguntas" && (
        <Preguntas 
          juegoSeleccionado={juegoSeleccionado} 
          setPantalla={setPantalla}
        />
      )}

      {pantalla === "resultados" && (
        <Resultados 
          juegoSeleccionado={juegoSeleccionado}
          setPantalla={setPantalla}
        />
      )}

      {pantalla === "configuracion" && (
        <Configuracion 
          setPantalla={setPantalla}
        />
      )}
    </div>
  );
}

export default App;
