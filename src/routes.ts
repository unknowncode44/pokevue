import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import HomeView from './views/HomeView.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/pokedex',
    name: 'pokedex',
    component: () => import('./views/PokedexView.vue'),
  },
  {
    path: '/pokemon/:id',
    name: 'pokemon',
    component: () => import('./views/PokemonView.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
