// usePintadas · VIENE HECHO (A7). Cuenta cuántas veces se ha pintado el componente que lo llama.
// Usa useRef para guardar un número que sobrevive entre pintadas SIN provocar otra pintada (UD10).
// En modo desarrollo React pinta dos veces cada componente (StrictMode): por eso el número crece de dos en dos.
import { useRef } from "react";

export default function usePintadas() {
  const veces = useRef(0);
  veces.current += 1;
  return veces.current;
}
