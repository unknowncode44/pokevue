<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { usePokedexStore } from '@/stores/pokedexStore';

const pokedex = usePokedexStore();

// storeToRefs: para desestructurar state y getters SIN perder reactividad.
const { seenCount, totalCount, progress, seenPokemons } = storeToRefs(pokedex);
</script>

<template>
  <section class="bg-white rounded-2xl shadow p-8">
    <h1 class="text-3xl font-bold text-zinc-800 mb-2">
      ¡Bienvenido, entrenador! 👋
    </h1>
    <p class="text-zinc-500 mb-6">
      Tu misión: completar la Pokédex. Entrá a la sección
      <RouterLink to="/pokedex" class="text-red-600 font-semibold hover:underline">Pokédex</RouterLink>
      y hacé click en cada pokémon para registrarlo.
    </p>

    <!-- Barra de progreso alimentada por el getter "progress" -->
    <div class="mb-2 flex justify-between text-sm text-zinc-600">
      <span>Progreso: {{ seenCount }} de {{ totalCount }} pokémons vistos</span>
      <span class="font-bold">{{ progress }}%</span>
    </div>
    <div class="w-full bg-zinc-200 rounded-full h-4 overflow-hidden">
      <div
        class="bg-red-500 h-4 rounded-full transition-all duration-500"
        :style="{ width: progress + '%' }"
      ></div>
    </div>

    <!-- Últimos avistamientos -->
    <div v-if="seenPokemons.length > 0" class="mt-6">
      <h2 class="font-semibold text-zinc-700 mb-2">Ya viste a:</h2>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="p in seenPokemons"
          :key="p.id"
          class="bg-zinc-100 px-3 py-1 rounded-full text-sm"
        >
          {{ p.emoji }} {{ p.name }}
        </span>
      </div>
    </div>

    <!-- Botón que dispara una action -->
    <button
      v-if="seenCount > 0"
      @click="pokedex.resetPokedex()"
      class="mt-6 bg-zinc-800 text-white px-4 py-2 rounded-lg hover:bg-zinc-700 transition-colors"
    >
      🔄 Reiniciar Pokédex
    </button>
  </section>
</template>
