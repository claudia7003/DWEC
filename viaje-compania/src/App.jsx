// App · el componente de arriba del todo. Aquí empiezas a escribir en el apartado A1.

import { COMPANIA_INICIAL, PORTADOR_INICIAL } from "./datos.js";
import Pergamino from "./dados/Pergamino.jsx";
import ListaCompania from "./componentes/ListaCompania.jsx";

export default function App() {
  return (
    <main>
      <header className="juego">
        <h1>⛰️ La Compañía de Molinoverde</h1>
        <p>
          Cinco caminantes, un anillo y un largo camino hasta la Montaña de
          Fuego
        </p>
      </header>
      <Pergamino titulo="La Compañía">
        <ListaCompania compania={COMPANIA_INICIAL} portador={PORTADOR_INICIAL} />
      </Pergamino>
    </main>
  );
}