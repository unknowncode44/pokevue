<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { usePokedexStore } from '@/stores/pokedexStore';

const route = useRoute();
const pokedex = usePokedexStore();

const id = computed(() => Number(route.params.id));
const pokemon = computed(() => pokedex.getPokemonById(id.value));

// Al entrar a esta vista, "avistamos" al pokémon: disparamos la action.
// Antes hubiéramos tenido que emitir un evento hasta App.vue... 😮‍💨
onMounted(() => {
  pokedex.markAsSeen(id.value);
});
</script>

<template>
  <section v-if="pokemon" class="bg-white rounded-2xl shadow p-8 text-center max-w-md mx-auto">
    <p class="text-8xl mb-4">{{ pokemon.emoji }}</p>

    <p class="text-sm text-zinc-400 font-mono">
      #{{ String(pokemon.id).padStart(3, '0') }}
    </p>
    <h1 class="text-3xl font-bold text-zinc-800">{{ pokemon.name }}</h1>

    <span class="inline-block mt-2 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
      Tipo: {{ pokemon.type }}
    </span>

    <p class="mt-4 text-zinc-600">{{ pokemon.description }}</p>

    <p class="mt-4 text-green-600 font-semibold text-sm">
      ✅ ¡Registrado en tu Pokédex!
    </p>

    <RouterLink
      to="/pokedex"
      class="inline-block mt-6 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
    >
      ← Volver a la Pokédex
    </RouterLink>
  </section>

  <section v-else class="text-center text-zinc-500 mt-12">
    <p class="text-6xl mb-4">🕵️</p>
    <p>Ese pokémon no existe en esta Pokédex...</p>
    <RouterLink to="/pokedex" class="text-red-600 font-semibold hover:underline">
      Volver
    </RouterLink>
  </section>
</template>
