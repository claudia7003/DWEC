// useCompania · ✍️ A3. Tu primer hook propio: toda la lógica de la Compañía en un sitio.
// Lo empiezas en el A3 (moviendo aquí lo que hiciste en App en el A2) y lo mejoras en el A7 (useCallback).
// Mira el enunciado: cada paso te dice qué tocar.
import { useState } from "react";
import { COMPANIA_INICIAL, PORTADOR_INICIAL } from "../datos.js";

export default function useCompania() {
  const [compania, setCompania] = useState(COMPANIA_INICIAL);
  const [portador, setPortador] = useState(PORTADOR_INICIAL);

  // ✍️ A3 · Trae aquí, desde App, las funciones del A2: darAnillo(id), herir(id) y descansar(id).
  //    Recuerda: el array de antes no se toca; map devuelve uno nuevo.

  // ✍️ A3 · reclutar(nuevo): añade al final un caminante nuevo con un id que no se repita (Date.now() vale)
  //    y el emblema "✧". Tampoco aquí se toca el array de antes.

  // ✍️ A3 · Devuelve un objeto con lo que necesita App:
  //    { compania, portador, darAnillo, herir, descansar, reclutar }
  return { compania, portador, setCompania, setPortador };
}
