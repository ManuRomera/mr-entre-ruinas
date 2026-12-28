import test from "node:test";
import assert from "node:assert/strict";
import { sanearEstado } from "../module/permisos.mjs";

test("el estado compartido solo admite lo que cambian las ventanas, con su tipo", () => {
  assert.deepEqual(sanearEstado({ fase: "cold", lugar: "Puente", vocesTemporada: ["Actor.a", 3], refugio: "" }),
    { fase: "cold", lugar: "Puente", vocesTemporada: ["Actor.a"], refugio: "" });
  assert.deepEqual(sanearEstado({ temporada: 9, episodio: 9, fase: "constructor", lugar: { a: 1 }, vocesTemporada: "x", otra: 1 }), {});
  assert.deepEqual(sanearEstado(null), {});
});
