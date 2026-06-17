<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { usePokedexStore } from '@/stores/pokedexStore';

const pokedex = usePokedexStore();

// storeToRefs: para desestructurar state y getters SIN perder reactividad.
const { seen, seenCount } = storeToRefs(pokedex);
</script>

<template>
  <section class="bg-white rounded-2xl shadow p-8">
    <h1 class="text-3xl font-bold text-zinc-800 mb-2">
      ¡Bienvenido, entrenador! 👋
    </h1>
    <p class="text-zinc-500 mb-6">
      Ahora los pokémons salen de un servidor real. Entrá a la
      <RouterLink to="/pokedex" class="text-red-600 font-semibold hover:underline">Pokédex</RouterLink>
      y hacé click en cada uno para descubrirlo.
    </p>

    <!-- Contador de descubiertos (estado LOCAL, no viene de la API) -->
    <div class="bg-zinc-50 rounded-xl p-4 text-center">
      <p class="text-4xl font-bold text-red-600">{{ seenCount }}</p>
      <p class="text-sm text-zinc-500">pokémons descubiertos</p>
    </div>

    <!-- Galería de descubiertos -->
    <div v-if="seen.length > 0" class="mt-6">
      <h2 class="font-semibold text-zinc-700 mb-2">Ya descubriste a:</h2>
      <div class="flex flex-wrap gap-3">
        <RouterLink
          v-for="p in seen"
          :key="p.id"
          :to="`/pokemon/${p.id}`"
          class="flex flex-col items-center w-20"
        >
          <img :src="p.image" :alt="p.name" class="w-14 h-14 object-contain" />
          <span class="text-xs text-zinc-600 capitalize truncate w-full text-center">{{ p.name }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- Botón que dispara una action local -->
    <button
      v-if="seenCount > 0"
      @click="pokedex.resetSeen()"
      class="mt-6 bg-zinc-800 text-white px-4 py-2 rounded-lg hover:bg-zinc-700 transition-colors"
    >
      🔄 Reiniciar descubiertos
    </button>
  </section>
</template>
