import { apiClient } from '@/api/client';
import type { PaginatedResult, PokemonDetail, PokemonSummary } from '@/types/pokemon';
import type {
  ListPokemonParams,
  PokeApiListResponse,
  PokeApiPokemonDetail,
  PokeApiSpecies,
} from './types';

/**
 * CONTROLLER DE POKÉMON
 * ---------------------
 * Una función por endpoint. Cada una:
 *   1. recibe argumentos tipados,
 *   2. llama al cliente compartido con el verbo HTTP que corresponde,
 *   3. TRADUCE la respuesta cruda al modelo de dominio,
 *   4. devuelve el dato limpio.
 *
 * Esta es la ÚNICA capa que conoce URLs y la forma del JSON. Si el día
 * de mañana cambia un endpoint, se toca solo acá.
 *
 * Importante: NO maneja loading ni errores. Si algo falla, deja que la
 * excepción se propague hacia el store.
 */

// Path raíz del recurso: lo escribimos una sola vez.
const BASE = '/pokemon';
const SPECIES = '/pokemon-species';

/**
 * Helpers de mapeo (privados de este archivo).
 * Concentran la "traducción" crudo -> dominio.
 */

// La API no nos da el id en el listado, pero sí una URL como
// ".../pokemon/25/". Le sacamos el número del final.
function idFromUrl(url: string): number {
  const parts = url.split('/').filter(Boolean);
  return Number(parts[parts.length - 1]);
}

// Imagen "oficial" derivada del id (así evitamos una llamada por pokémon).
function imageFromId(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

/**
 * GET /pokemon?limit=&offset=
 * Devuelve el listado paginado ya normalizado a PokemonSummary[].
 */
export const getPokemonList = async (
  params: ListPokemonParams,
): Promise<PaginatedResult<PokemonSummary>> => {
  const res = await apiClient.get<PokeApiListResponse>(BASE, { params });

  const items: PokemonSummary[] = res.data.results.map((item) => {
    const id = idFromUrl(item.url);
    return { id, name: item.name, image: imageFromId(id) };
  });

  return { items, total: res.data.count };
};

/**
 * GET /pokemon/{id}
 * Devuelve el detalle (sin la descripción: esa vive en otro endpoint).
 */
export const getPokemonById = async (
  id: number,
): Promise<Omit<PokemonDetail, 'description'>> => {
  const res = await apiClient.get<PokeApiPokemonDetail>(`${BASE}/${id}`);
  const data = res.data;

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other?.['official-artwork']?.front_default || imageFromId(data.id),
    types: data.types.map((t) => t.type.name),
    height: data.height / 10, // decímetros -> metros
    weight: data.weight / 10, // hectogramos -> kilogramos
    stats: data.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
  };
};

/**
 * GET /pokemon-species/{id}
 * Devuelve solo la descripción, preferentemente en español.
 */
export const getPokemonDescription = async (id: number): Promise<string> => {
  const res = await apiClient.get<PokeApiSpecies>(`${SPECIES}/${id}`);

  const entries = res.data.flavor_text_entries;
  // Buscamos primero en español; si no hay, caemos a inglés.
  const chosen =
    entries.find((e) => e.language.name === 'es') ||
    entries.find((e) => e.language.name === 'en');

  // La API mete saltos de línea raros (\n y \f): los limpiamos.
  return chosen ? chosen.flavor_text.replace(/[\n\f]/g, ' ') : 'Sin descripción disponible.';
};
