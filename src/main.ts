import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from './routes';
import App from './App.vue';
import './assets/main.css';

const app = createApp(App);

app.use(createPinia()); // ¡Activamos Pinia!
app.use(router);

app.mount('#app');
