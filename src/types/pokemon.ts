/**
 * MODELO DE DOMINIO
 * -----------------
 * Así representamos un pokémon DENTRO de nuestra app: limpio, con solo
 * lo que necesitamos y con nombres claros. El resto de la app (store,
 * vistas, componentes) trabaja siempre con estos tipos, nunca con la
 * forma cruda de la API (la que devuelve el servidor).
 */

// Versión liviana para la grilla del listado.
export interface PokemonSummary {
  id: number;
  name: string;
  image: string; // URL de la imagen (la derivamos del id)
}

// Versión completa para la ficha de detalle.
export interface PokemonStat {
  name: string; // ej: "hp", "attack"
  value: number;
}

export interface PokemonDetail {
  id: number;
  name: string;
  image: string;
  types: string[]; // ej: ["electric"]
  height: number; // en metros (ya convertido)
  weight: number; // en kilogramos (ya convertido)
  stats: PokemonStat[];
  description: string; // texto en español (cuando existe)
}

/**
 * Resultado de listado paginado, ya normalizado a nuestro dominio.
 * Genérico y reutilizable: cualquier listado de la app puede usarlo.
 */
export interface PaginatedResult<T> {
  items: T[];
  total: number;
}
