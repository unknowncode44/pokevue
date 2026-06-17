<script setup lang="ts">
import { onMounted } from 'vue';
import PokemonCard from '@/components/PokemonCard.vue';
import { usePokedexStore } from '@/stores/pokedexStore';

const pokedex = usePokedexStore();

// Al montar la vista, pedimos la primera página al servidor.
onMounted(() => {
  if (pokedex.list.length === 0) {
    pokedex.fetchList();
  }
});
</script>

<template>
  <section>
    <h1 class="text-3xl font-bold text-zinc-800 mb-1">Pokédex 📕</h1>
    <p class="text-zinc-500 mb-6">
      Estos datos ahora vienen de un servidor real (PokeAPI). Hacé click en un
      pokémon para verlo de cerca (y descubrirlo).
    </p>

    <!-- 1) ESTADO: cargando -->
    <div v-if="pokedex.isLoading" class="text-center py-16 text-zinc-500">
      <p class="text-4xl mb-3 animate-spin inline-block">⏳</p>
      <p>Cargando pokémons...</p>
    </div>

    <!-- 2) ESTADO: error -->
    <div
      v-else-if="pokedex.error"
      class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-6 text-center"
    >
      <p class="font-semibold mb-2">😵 {{ pokedex.error }}</p>
      <button
        @click="pokedex.fetchList()"
        class="mt-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
      >
        Reintentar
      </button>
    </div>

    <!-- 3) ESTADO: vacío -->
    <div v-else-if="pokedex.list.length === 0" class="text-center py-16 text-zinc-400">
      No hay pokémons para mostrar.
    </div>

    <!-- 4) ESTADO: datos -->
    <template v-else>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        <PokemonCard
          v-for="pokemon in pokedex.list"
          :key="pokemon.id"
          :pokemon="pokemon"
        />
      </div>

      <!-- Paginación: Anterior / Siguiente -->
      <div class="flex items-center justify-center gap-4 mt-8">
        <button
          @click="pokedex.prevPage()"
          :disabled="!pokedex.hasPrev"
          class="px-4 py-2 rounded-lg bg-white shadow disabled:opacity-40 disabled:cursor-not-allowed hover:bg-zinc-50"
        >
          ← Anterior
        </button>

        <span class="text-zinc-600 text-sm">
          Página {{ pokedex.currentPage }} de {{ pokedex.totalPages }}
        </span>

        <button
          @click="pokedex.nextPage()"
          :disabled="!pokedex.hasNext"
          class="px-4 py-2 rounded-lg bg-white shadow disabled:opacity-40 disabled:cursor-not-allowed hover:bg-zinc-50"
        >
          Siguiente →
        </button>
      </div>
    </template>
  </section>
</template>
