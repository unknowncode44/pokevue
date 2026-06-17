import { defineStore } from 'pinia';
import axios from 'axios';
import type { PokemonDetail, PokemonSummary } from '@/types/pokemon';
import {
  getPokemonById,
  getPokemonDescription,
  getPokemonList,
} from '@/api/pokemon/controller';

interface PokedexState {
  // --- Datos que vienen del servidor ---
  list: PokemonSummary[]; // la página actual del listado
  total: number; // cuántos pokémons hay en total (lo dice la API)
  offset: number; // desde qué posición pedimos (paginación)
  limit: number; // cuántos pedimos por página
  detail: PokemonDetail | null; // el pokémon abierto en la ficha

  // --- Estado de la petición (para la UI) ---
  isLoading: boolean;
  error: string | null;

  // --- Estado LOCAL del cliente (no va a la API) ---
  seen: PokemonSummary[]; // los que el usuario ya "vio"
}

export const usePokedexStore = defineStore('pokedex', {
  state: (): PokedexState => ({
    list: [],
    total: 0,
    offset: 0,
    limit: 20,
    detail: null,
    isLoading: false,
    error: null,
    seen: [],
  }),

  getters: {
    // --- Paginación (datos derivados, como computed) ---
    currentPage: (state) => Math.floor(state.offset / state.limit) + 1,
    totalPages: (state) => Math.ceil(state.total / state.limit),
    hasPrev: (state) => state.offset > 0,
    hasNext: (state) => state.offset + state.limit < state.total,

    // --- Feature local "visto/no visto" ---
    seenCount: (state) => state.seen.length,
    isSeen: (state) => (id: number) => state.seen.some((p) => p.id === id),
  },

  actions: {
    /**
     * Trae la página actual del listado desde la API.
     * Patrón de toda action que pega al server:
     *   loading on -> limpiar error -> await -> éxito o catch -> loading off
     */
    async fetchList() {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getPokemonList({ limit: this.limit, offset: this.offset });
        this.list = res.items;
        this.total = res.total;
      } catch (err) {
        this.error = this.normalizeError(err, 'No pudimos cargar la lista de pokémons.');
        throw err; // re-lanzamos para que la vista pueda reaccionar
      } finally {
        this.isLoading = false;
      }
    },

    /**
     * Trae el detalle de un pokémon. Acá ORQUESTAMOS dos llamadas:
     * el detalle y la descripción viven en endpoints distintos.
     * Como son independientes, las disparamos en paralelo con Promise.all.
     */
    async fetchDetail(id: number) {
      this.isLoading = true;
      this.error = null;
      this.detail = null;
      try {
        const [base, description] = await Promise.all([
          getPokemonById(id),
          getPokemonDescription(id),
        ]);
        this.detail = { ...base, description };

        // Estado LOCAL: lo marcamos como visto (sin tocar la API).
        this.markAsSeen({ id: base.id, name: base.name, image: base.image });
      } catch (err) {
        this.error = this.normalizeError(err, 'No pudimos cargar este pokémon.');
        throw err;
      } finally {
        this.isLoading = false;
      }
    },

    nextPage() {
      if (this.hasNext) {
        this.offset += this.limit;
        this.fetchList();
      }
    },

    prevPage() {
      if (this.hasPrev) {
        this.offset = Math.max(0, this.offset - this.limit);
        this.fetchList();
      }
    },

    // --- Acciones del estado local ---
    markAsSeen(pokemon: PokemonSummary) {
      if (!this.seen.some((p) => p.id === pokemon.id)) {
        this.seen.push(pokemon);
      }
    },

    resetSeen() {
      this.seen = [];
    },

    /**
     * Traduce un error de Axios a un mensaje lindo para el usuario.
     * Privado de uso interno del store.
     */
    normalizeError(err: unknown, fallback: string): string {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 404) return 'No encontramos ese pokémon.';
        if (err.code === 'ECONNABORTED') return 'El servidor tardó demasiado en responder.';
        return fallback;
      }
      return 'Ocurrió un error inesperado.';
    },
  },
});
