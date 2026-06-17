<script setup lang="ts">
import type { PokemonSummary } from '@/types/pokemon';
import { usePokedexStore } from '@/stores/pokedexStore';

// La card sigue recibiendo SU pokémon por props (componente de presentación).
// Lo que viene del listado ahora es data del servidor, no del mock.
defineProps<{ pokemon: PokemonSummary }>();

// El estado global "¿ya lo vi?" lo consultamos al store.
const pokedex = usePokedexStore();
</script>

<template>
  <RouterLink
    :to="`/pokemon/${pokemon.id}`"
    class="block bg-white rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition-all p-4 text-center"
  >
    <!-- La misma imagen del servidor: si no fue vista, la mostramos
         como silueta negra con un filtro CSS (brightness-0). -->
    <img
      :src="pokemon.image"
      :alt="pokemon.name"
      loading="lazy"
      class="w-24 h-24 mx-auto object-contain transition-all duration-300"
      :class="pokedex.isSeen(pokemon.id) ? '' : 'brightness-0 opacity-60'"
    />

    <template v-if="pokedex.isSeen(pokemon.id)">
      <p class="font-bold text-zinc-800 capitalize">{{ pokemon.name }}</p>
      <p class="text-xs text-zinc-400 font-mono">#{{ String(pokemon.id).padStart(3, '0') }}</p>
    </template>

    <template v-else>
      <p class="font-bold text-zinc-400">¿Quién es?</p>
      <p class="text-xs text-zinc-300 font-mono">#{{ String(pokemon.id).padStart(3, '0') }}</p>
    </template>
  </RouterLink>
</template>
