import TarjetaCaminante from "./TarjetaCaminante.jsx";

export default function ListaCompania({ compania, portador }) {
  return (
    <ul className="lista">
      {compania.map((c) => (
        <TarjetaCaminante key={c.id} caminante={c} esPortador={c.id === portador} />
      ))}
    </ul>
  );
}