<script setup lang="ts">
import type { Pokemon } from '@/types/pokemon';
import { usePokedexStore } from '@/stores/pokedexStore';

// Las props siguen existiendo y siguen siendo útiles:
// este componente es "de presentación", recibe SU pokémon del padre.
defineProps<{ pokemon: Pokemon }>();

// Pero el estado global (¿fue visto o no?) lo consultamos al store.
const pokedex = usePokedexStore();
</script>

<template>
  <RouterLink
    :to="`/pokemon/${pokemon.id}`"
    class="block bg-white rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition-all p-4 text-center"
  >
    <!-- Pokémon ya visto: mostramos sus datos -->
    <template v-if="pokedex.isSeen(pokemon.id)">
      <p class="text-5xl mb-2">{{ pokemon.emoji }}</p>
      <p class="font-bold text-zinc-800">{{ pokemon.name }}</p>
      <span class="inline-block mt-1 text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
        {{ pokemon.type }}
      </span>
    </template>

    <!-- Pokémon no visto: misterio total -->
    <template v-else>
      <p class="text-5xl mb-2 grayscale opacity-40">❓</p>
      <p class="font-bold text-zinc-400">#{{ String(pokemon.id).padStart(3, '0') }}</p>
      <span class="inline-block mt-1 text-xs bg-zinc-100 text-zinc-400 px-2 py-0.5 rounded-full">
        ¿Quién es?
      </span>
    </template>
  </RouterLink>
</template>
