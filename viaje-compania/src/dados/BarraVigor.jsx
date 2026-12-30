// BarraVigor · VIENE HECHA. Diez rayitas: tantas verdes como vigor tenga el caminante.
export default function BarraVigor({ vigor }) {
  return (
    <div className="vigor" aria-label={`Vigor ${vigor} de 10`}>
      {Array.from({ length: 10 }, (_, i) => (
        <i key={i} className={i < vigor ? "lleno" : ""} />
      ))}
    </div>
  );
}
