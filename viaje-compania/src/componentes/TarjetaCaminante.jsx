import BarraVigor from "../dados/BarraVigor.jsx";

export default function TarjetaCaminante({ caminante, esPortador }) {
  const { nombre, raza, vigor, emblema } = caminante;
  const agotado = vigor === 0;

  let clases = "tarjeta";
  if (esPortador) clases += " portador";
  if (agotado) clases += " agotado";
  
  return (
    <li className={clases}>
      <h3>{emblema} {nombre}</h3>
      <p className="raza">{raza}</p>
      <BarraVigor vigor={vigor} />
      <p>Vigor {vigor} / 10</p>
      {esPortador && <p className="etiqueta anillo">💍 Lleva el Anillo</p>}
      {agotado && <p className="etiqueta agotado">Agotado</p>}
    </li>
  );
}