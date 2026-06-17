<script setup lang="ts">
import { computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { usePokedexStore } from '@/stores/pokedexStore';

const route = useRoute();
const pokedex = usePokedexStore();

const id = computed(() => Number(route.params.id));

// Al entrar (y cada vez que cambie el :id de la URL) pedimos el detalle.
// La action se encarga de las DOS llamadas (detalle + descripción)
// y además marca el pokémon como visto.
onMounted(() => pokedex.fetchDetail(id.value));
watch(id, (nuevoId) => pokedex.fetchDetail(nuevoId));

// Ancho de la barra de cada stat (las base_stat van de 0 a ~255).
function statWidth(value: number): string {
  return `${Math.min(100, Math.round((value / 200) * 100))}%`;
}
</script>

<template>
  <!-- 1) Cargando -->
  <div v-if="pokedex.isLoading" class="text-center py-16 text-zinc-500">
    <p class="text-4xl mb-3 animate-spin inline-block">⏳</p>
    <p>Cargando datos del pokémon...</p>
  </div>

  <!-- 2) Error -->
  <div
    v-else-if="pokedex.error"
    class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-6 text-center max-w-md mx-auto"
  >
    <p class="font-semibold mb-2">😵 {{ pokedex.error }}</p>
    <RouterLink to="/pokedex" class="text-red-600 font-semibold hover:underline">
      Volver a la Pokédex
    </RouterLink>
  </div>

  <!-- 3) Detalle -->
  <section
    v-else-if="pokedex.detail"
    class="bg-white rounded-2xl shadow p-8 text-center max-w-md mx-auto"
  >
    <img
      :src="pokedex.detail.image"
      :alt="pokedex.detail.name"
      class="w-40 h-40 mx-auto object-contain"
    />

    <p class="text-sm text-zinc-400 font-mono">
      #{{ String(pokedex.detail.id).padStart(3, '0') }}
    </p>
    <h1 class="text-3xl font-bold text-zinc-800 capitalize">{{ pokedex.detail.name }}</h1>

    <!-- Tipos -->
    <div class="flex justify-center gap-2 mt-2">
      <span
        v-for="tipo in pokedex.detail.types"
        :key="tipo"
        class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold capitalize"
      >
        {{ tipo }}
      </span>
    </div>

    <!-- Peso y altura -->
    <div class="flex justify-center gap-8 mt-4 text-sm text-zinc-600">
      <span>📏 {{ pokedex.detail.height }} m</span>
      <span>⚖️ {{ pokedex.detail.weight }} kg</span>
    </div>

    <!-- Descripción (en español, del endpoint species) -->
    <p class="mt-4 text-zinc-600 italic">"{{ pokedex.detail.description }}"</p>

    <!-- Stats -->
    <div class="mt-6 text-left space-y-2">
      <div v-for="stat in pokedex.detail.stats" :key="stat.name">
        <div class="flex justify-between text-xs text-zinc-500 mb-0.5">
          <span class="capitalize">{{ stat.name }}</span>
          <span>{{ stat.value }}</span>
        </div>
        <div class="w-full bg-zinc-200 rounded-full h-2 overflow-hidden">
          <div
            class="bg-red-500 h-2 rounded-full transition-all duration-500"
            :style="{ width: statWidth(stat.value) }"
          ></div>
        </div>
      </div>
    </div>

    <p class="mt-6 text-green-600 font-semibold text-sm">✅ ¡Descubierto!</p>

    <RouterLink
      to="/pokedex"
      class="inline-block mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
    >
      ← Volver a la Pokédex
    </RouterLink>
  </section>
</template>
