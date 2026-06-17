<script setup lang="ts">
import NavBar from '@/components/NavBar.vue';
</script>

<template>
  <div class="min-h-screen bg-zinc-100">
    <NavBar />
    <main class="max-w-5xl mx-auto p-6">
      <RouterView />
    </main>
  </div>
</template>
