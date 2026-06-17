import { defineStore } from 'pinia';
import type { Pokemon } from '@/types/pokemon';
import { pokemons } from '@/data/pokemons';

interface PokedexState {
  pokemons: Pokemon[];
  seenIds: number[];
}

export const usePokedexStore = defineStore('pokedex', {
  // STATE: la única fuente de verdad de nuestra aplicación.
  state: (): PokedexState => ({
    pokemons: pokemons,
    seenIds: [],
  }),

  // GETTERS: datos derivados del state (como los computed de un componente).
  getters: {
    totalCount: (state) => state.pokemons.length,

    seenCount: (state) => state.seenIds.length,

    // Porcentaje de progreso de la Pokédex (0 a 100).
    progress(): number {
      if (this.totalCount === 0) return 0;
      return Math.round((this.seenCount / this.totalCount) * 100);
    },

    seenPokemons: (state) =>
      state.pokemons.filter((p) => state.seenIds.includes(p.id)),

    // Getter dinámico: recibe un argumento y devuelve un booleano.
    isSeen: (state) => (id: number) => state.seenIds.includes(id),

    // Helper para buscar un pokémon por su id.
    getPokemonById: (state) => (id: number): Pokemon | undefined =>
      state.pokemons.find((p) => p.id === id),
  },

  // ACTIONS: la única puerta de entrada para modificar el state.
  actions: {
    markAsSeen(id: number) {
      // Evitamos duplicados: si ya fue visto, no hacemos nada.
      if (!this.seenIds.includes(id)) {
        this.seenIds.push(id);
      }
    },

    resetPokedex() {
      this.seenIds = [];
    },
  },
});
