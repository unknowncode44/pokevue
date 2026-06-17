import axios from 'axios';

/**
 * CLIENTE HTTP COMPARTIDO
 * -----------------------
 * Una ÚNICA instancia de Axios para toda la app. Todas las llamadas
 * pasan por acá: nunca usamos `axios` global ni `fetch` suelto.
 *
 * Acá concentramos la configuración común (baseURL, timeout, headers)
 * para no repetirla en cada controller.
 *
 * Nota: la PokeAPI es pública, así que NO hay nada de autenticación
 * (ni tokens, ni header Authorization). En un proyecto con login,
 * acá iría un interceptor de request que inyecta el token.
 */
export const apiClient = axios.create({
  // Tomamos la URL de la variable de entorno; si no existe, usamos la pública.
  baseURL: import.meta.env.VITE_POKEAPI_URL || 'https://pokeapi.co/api/v2',
  timeout: 10000, // 10s: si el server no responde, cortamos.
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * INTERCEPTOR DE RESPONSE
 * Se ejecuta ante CADA respuesta, antes de que llegue al controller.
 * Lo usamos como "red de seguridad" transversal para los errores:
 * dejamos un log claro y volvemos a propagar el error para que el
 * store (y después la vista) decidan qué mostrarle al usuario.
 */
apiClient.interceptors.response.use(
  // 1er argumento: qué hacer si la respuesta fue exitosa (la dejamos pasar)
  (response) => response,
  // 2do argumento: qué hacer si hubo error
  (error) => {
    if (error.response) {
      // El server respondió con un código de error (404, 500, etc.)
      console.error(`[API] ${error.response.status} en ${error.config?.url}`);
    } else if (error.request) {
      // No hubo respuesta (sin internet, timeout, server caído)
      console.error('[API] Sin respuesta del servidor:', error.message);
    } else {
      console.error('[API] Error al armar el request:', error.message);
    }
    // Propagamos el error: el controller NO lo maneja, lo hace el store.
    return Promise.reject(error);
  },
);
