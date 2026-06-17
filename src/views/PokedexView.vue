<script setup lang="ts">
import PokemonCard from '@/components/PokemonCard.vue';
import { usePokedexStore } from '@/stores/pokedexStore';

const pokedex = usePokedexStore();
</script>

<template>
  <section>
    <h1 class="text-3xl font-bold text-zinc-800 mb-1">Pokédex 📕</h1>
    <p class="text-zinc-500 mb-6">
      Hacé click en un pokémon para verlo de cerca (y registrarlo como visto).
    </p>

    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      <!-- La lista viene del store; cada card recibe su pokémon por props -->
      <PokemonCard
        v-for="pokemon in pokedex.pokemons"
        :key="pokemon.id"
        :pokemon="pokemon"
      />
    </div>
  </section>
</template>
