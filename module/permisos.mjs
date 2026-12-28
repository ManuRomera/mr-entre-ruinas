/**
 * Qué puede cambiar la mesa del estado compartido. Aquí no hay director: cualquier jugador puede hacerlo,
 * pero solo con las claves de las ventanas del juego y con el tipo correcto.
 * Temporada y episodio no están: solo avanzan al cerrar el episodio.
 */
import { FASES } from "./listas.mjs";

const TEXTOS = ["voz", "lugar", "problema", "amenaza", "pregunta", "cliffhanger", "refugio"];
const MAX_TEXTO = 5000;

export function sanearEstado(cambios) {
  const c = cambios && typeof cambios === "object" ? cambios : {};
  const v = {};
  for (const k of TEXTOS) if (typeof c[k] === "string") v[k] = c[k].slice(0, MAX_TEXTO);
  if (typeof c.fase === "string" && Object.hasOwn(FASES, c.fase)) v.fase = c.fase;
  if (Array.isArray(c.vocesTemporada)) v.vocesTemporada = c.vocesTemporada.filter(x => typeof x === "string").slice(0, 50);
  return v;
}
