// Pergamino · VIENE HECHO. Una sección de la página con su título. Lo que pongas entre <Pergamino> y </Pergamino>
// le llega en la prop «children» y se pinta debajo del título (UD7, apartado de children).
export default function Pergamino({ titulo, children }) {
  return (
    <section>
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}
