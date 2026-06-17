/**
 * CONTRATOS DE DATOS DE LA POKEAPI (forma "cruda")
 * ------------------------------------------------
 * Acá describimos EXACTAMENTE cómo nos llega el JSON desde el servidor.
 * Solo interfaces, sin lógica. Estos tipos son "feos" a propósito:
 * reflejan la API real. El controller los traduce a nuestro modelo
 * de dominio (más limpio) para que el resto de la app no los vea.
 */

// --- Parámetros que le mandamos al endpoint de listado ---
export interface ListPokemonParams {
  limit: number;
  offset: number;
}

// --- Respuesta del listado: GET /pokemon?limit=&offset= ---
// Ojo: cada item trae SOLO el nombre y una URL, ni id ni imagen.
export interface PokeApiListItem {
  name: string;
  url: string;
}

export interface PokeApiListResponse {
  count: number; // total de pokémons que existen en la API
  next: string | null; // URL de la página siguiente (o null)
  previous: string | null; // URL de la página anterior (o null)
  results: PokeApiListItem[];
}

// --- Respuesta del detalle: GET /pokemon/{id} ---
// (Solo tipamos los campos que realmente vamos a usar.)
export interface PokeApiType {
  slot: number;
  type: { name: string; url: string };
}

export interface PokeApiStat {
  base_stat: number;
  effort: number;
  stat: { name: string; url: string };
}

export interface PokeApiSprites {
  front_default: string | null;
  other?: {
    'official-artwork'?: {
      front_default: string | null;
    };
  };
}

export interface PokeApiPokemonDetail {
  id: number;
  name: string;
  height: number; // viene en decímetros
  weight: number; // viene en hectogramos
  types: PokeApiType[];
  stats: PokeApiStat[];
  sprites: PokeApiSprites;
}

// --- Respuesta de la especie: GET /pokemon-species/{id} ---
// La usamos solo para sacar la descripción (en español si está disponible).
export interface PokeApiFlavorText {
  flavor_text: string;
  language: { name: string; url: string };
}

export interface PokeApiSpecies {
  flavor_text_entries: PokeApiFlavorText[];
}
