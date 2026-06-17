<script setup lang="ts">
import { usePokedexStore } from '@/stores/pokedexStore';

// Antes, para mostrar este contador acá, App.vue debería habernos
// pasado los datos por props. Ahora el NavBar se sirve solo del store.
const pokedex = usePokedexStore();
</script>

<template>
  <nav class="bg-red-600 text-white shadow-lg">
    <div class="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
      <RouterLink to="/" class="text-xl font-bold tracking-wide">
        🔴 Pokédex ITS
      </RouterLink>

      <div class="flex items-center gap-6">
        <RouterLink to="/" class="hover:underline">Inicio</RouterLink>
        <RouterLink to="/pokedex" class="hover:underline">Pokédex</RouterLink>

        <!-- Contador global: lee getters del store -->
        <span class="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
          👀 {{ pokedex.seenCount }} / {{ pokedex.totalCount }}
        </span>
      </div>
    </div>
  </nav>
</template>
