// ============================================================================
//  DWEC · Examen Parcial 1 · Modelo B (práctica de recuperación)
//  Alumno/a:
// ============================================================================
//  Normas:
//    - Completa SOLO las funciones. No cambies nombres ni parámetros, y no
//      quites los `export`.
//    - Nada de `var` ni de `==` / `!=`.
//    - No modifiques el array ni los objetos que recibes (inmutabilidad).
//    - Una función a medias también puntúa.
//  Comprueba con:  node pruebas.js
// ============================================================================

import { juegos } from "./datos.js";

export const redondear = (n) => Math.round(n * 100) / 100;

// Ejercicio 1 (1 punto) · filter + map
// Devuelve los TÍTULOS de los juegos con pocas unidades (menos de 3).
//   titulosConPocoStock(juegos) → ["Gol Total", "Carreras Turbo", "Laberinto", "Granja Feliz"]
export const titulosConPocoStock = (lista) => {
    return lista.filter((juego) => juego.stock < 3)
    .map((juego) => juego.titulo);  

};

// Ejercicio 2 (1 punto) · switch o ternario + parámetro por defecto
// Precio según el estado, redondeado a 2 decimales:
//   "usado" → −30 %   ·   "nuevo" → igual   ·   "coleccionista" → +50 %
//   Sin estado se entiende "nuevo". Cualquier otro estado → null.
//   precioPorEstado(20, "coleccionista") → 30     precioPorEstado(20) → 20
// Escríbela como FUNCIÓN DECLARADA.
export function precioPorEstado(precio, estado = "nuevo") {
    switch(estado){
        case "usado":
            precio = 0.30;
            break;
        case "nuevo":
            precio = 1;
            break;
        case "coleccionista":
            precio = 1.50;
            break;
        default:
            return null;
    }
    return redondear(precio);
}

// Ejercicio 3 (1,5 puntos) · find + ?. + ??
// Busca el juego por id y devuelve un texto:
//   "Isla Perdida · nota: 9/10"
//   "Gol Total · nota: 0/10"          ← 0 es un dato válido
//   "Bloques · nota: sin valorar"     ← la propiedad no existe
//   "No existe el juego 99"           ← id que no está en la lista
export const fichaNota = (lista, id) => {
    const juego = lista.find((item) => item.id === id);
    if (!juego) return `No existe el juego ${id}`;

    const nota = juego?.nota ?? "sin valorar";
    return typeof nota === "number"
        ? `${juego.titulo} · nota: ${nota}/10`
        : `${juego.titulo} · nota ${nota}`;
};

// Ejercicio 4 (1,5 puntos) · reduce
// Valor del stock (precio × stock) SOLO de los juegos de la plataforma indicada,
// redondeado a 2 decimales. Si no hay ninguno, o la lista está vacía → 0.
//   valorPorPlataforma(juegos, "switch") → 325
//   valorPorPlataforma(juegos, "xbox")   → 0
// Escríbela como EXPRESIÓN DE FUNCIÓN.
export const valorPorPlataforma = function (lista, plataforma) {};

// Ejercicio 5 (1,5 puntos) · inmutabilidad (map + spread)
// Sube un `porcentaje` (por defecto 10) el precio de TODOS los juegos de la
// `plataforma` indicada. Devuelve un ARRAY NUEVO; los demás quedan igual.
// Redondea a 2 decimales. La lista original NO puede cambiar.
//   subirPrecios(juegos, "pc", 100)  → Bloques 19.9, Laberinto 17
//   subirPrecios(juegos, "switch")   → Isla Perdida 55, Carreras Turbo 44, Granja Feliz 49.5
export const subirPrecios = (lista, plataforma, porcentaje) => {};

// Ejercicio 6 (2 puntos) · closure + parámetro rest
// crearRegistroPrestamos() devuelve un objeto con tres funciones que comparten
// un registro PRIVADO:
//   - prestar(socio, ...ids): apunta que ese socio se lleva esos juegos y
//     devuelve cuántos se lleva.
//   - vecesPrestado(id): en cuántos préstamos aparece ese juego (0 si ninguno).
//   - socios(): ARRAY NUEVO con el socio de cada préstamo, en orden.
//   const r = crearRegistroPrestamos();
//   r.prestar("Ana", 1, 3, 5)  → 3
//   r.prestar("Luis", 3)       → 1
//   r.vecesPrestado(3)         → 2        r.vecesPrestado(7) → 0
//   r.socios()                 → ["Ana", "Luis"]
export const crearRegistroPrestamos = () => {};

// Ejercicio 7 (1,5 puntos) · funciones de alto orden
// a) descartarCon(lista, criterio): array nuevo con los elementos para los que
//    criterio(elemento) es FALSE. PROHIBIDO usar .filter(): for...of y spread.
// b) conStockMayorQue(min): devuelve una FUNCIÓN que recibe un juego y dice
//    si su stock es mayor que `min`.
//   descartarCon(juegos, conStockMayorQue(1)).map((j) => j.titulo)
//   → ["Gol Total", "Laberinto", "Granja Feliz"]
export const descartarCon = (lista, criterio) => {};

export const conStockMayorQue = (min) => {};