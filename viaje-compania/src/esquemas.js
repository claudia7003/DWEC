// Las reglas de los formularios, con Zod (UD9). Las usas en el A4 (diario), el A5 (reclutar) y el A★ (armería).
import { z } from "zod";
import { RAZAS } from "./datos.js";

// A4 · Una entrada del diario. La primera regla ya está escrita: fíjate en cómo va y escribe las otras tres.
export const esquemaEntrada = z.object({
  aventura: z.string().trim().min(5, "Cuenta qué pasó (al menos 5 letras)"),
  // ✍️ A4 · etapa: un texto que no puede estar vacío → "Elige dónde pasó"
  // ✍️ A4 · experiencia: un número entero de 0 a 500, con un mensaje por regla:
  //    no es un número → "Escribe la experiencia ganada" · tiene decimales → "La experiencia va sin decimales"
  //    menor que 0 → "La experiencia no puede ser negativa" · mayor que 500 → "Como mucho, 500 de experiencia"
  // ✍️ A4 · botin: verdadero o falso
});

// A5 · Las reglas del formulario de reclutar del A3, ahora aquí. La de la raza ya está escrita.
export const esquemaRecluta = z.object({
  // ✍️ A5 · nombre: sin los espacios de los lados, que cumpla la expresión regular del A3
  //    → "El nombre lleva de 3 a 20 letras (y espacios)"
  raza: z.enum(RAZAS, "Elige una raza"),
  // ✍️ A5 · vigor: no es un número → "Escribe el vigor" · tiene decimales → "El vigor va sin decimales"
  //    menor que 1 → "Mínimo 1" · mayor que 10 → "Máximo 10"
});

// ✍️ A★ · esquemaEncargo: las reglas del encargo al herrero de la armería. Las escribes tú (mira los requisitos).

// VIENE HECHA · Convierte un safeParse fallido en { campo: "primer mensaje de error" }.
//    const resultado = esquemaEntrada.safeParse(datos);
//    if (!resultado.success) setErrores(erroresPorCampo(resultado));
export function erroresPorCampo(resultado) {
  const porCampo = z.flattenError(resultado.error).fieldErrors;
  return Object.fromEntries(
    Object.entries(porCampo).map(([campo, mensajes]) => [campo, mensajes[0]]),
  );
}
