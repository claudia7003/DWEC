// Los datos con los que empieza el juego. Vienen hechos: no hace falta tocarlos.

// La Compañía: cinco caminantes. El vigor va de 0 (agotado) a 10.
export const COMPANIA_INICIAL = [
  { id: 1, nombre: "Bren Hojaverde", raza: "Mediano", vigor: 7, emblema: "🍃" },
  { id: 2, nombre: "Lithiel", raza: "Elfa", vigor: 9, emblema: "🏹" },
  { id: 3, nombre: "Durgan Martillo", raza: "Enano", vigor: 8, emblema: "⚒️" },
  {
    id: 4,
    nombre: "Aldra de Vado Gris",
    raza: "Humana",
    vigor: 6,
    emblema: "🛡️",
  },
  { id: 5, nombre: "Orvald del Bastón", raza: "Mago", vigor: 5, emblema: "✨" },
];

// Al empezar, el Anillo lo lleva Bren (el id 1).
export const PORTADOR_INICIAL = 1;

// Las razas que se pueden elegir al reclutar.
export const RAZAS = ["Mediano", "Elfa", "Enano", "Humana", "Mago"];

// A★ · La armería de los enanos: las monedas con las que empieza la Compañía y las armas del herrero.
export const MONEDAS_INICIALES = 40;
export const ARMERIA = [
  { id: "hacha", nombre: "Hacha de Hierro Viejo", precio: 18, raza: "Enano" },
  { id: "espada", nombre: "Espada de la Marca", precio: 15, raza: "Humana" },
  { id: "arco", nombre: "Arco de tejo élfico", precio: 14, raza: "Elfa" },
  { id: "escudo", nombre: "Escudo de roble", precio: 9, raza: "Humana" },
  { id: "yelmo", nombre: "Yelmo enano", precio: 11, raza: "Enano" },
  { id: "capa", nombre: "Capa gris de viaje", precio: 6, raza: "Mediano" },
];

// Los nombres de las etapas del viaje, para el desplegable del diario (A4).
// En la P4, el mapa entero (con su peligro) llega del servidor.
export const ETAPAS = [
  "Molinoverde",
  "Vado de los Juncos",
  "Bosque de Hojanegra",
  "Paso de las Nieves",
  "Minas de Hierro Viejo",
  "Río Largo",
  "Montaña de Fuego",
];
