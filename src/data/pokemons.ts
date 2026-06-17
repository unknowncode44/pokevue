import type { Pokemon } from '@/types/pokemon';

// Datos locales: por ahora no consumimos ninguna API.
export const pokemons: Pokemon[] = [
  { id: 1, name: 'Bulbasaur', type: 'Planta', emoji: '🌱', description: 'Lleva una semilla en el lomo desde que nace. Crece con él.' },
  { id: 4, name: 'Charmander', type: 'Fuego', emoji: '🔥', description: 'La llama de su cola indica su estado de salud y de ánimo.' },
  { id: 7, name: 'Squirtle', type: 'Agua', emoji: '💧', description: 'Se esconde en su caparazón y ataca lanzando chorros de agua.' },
  { id: 25, name: 'Pikachu', type: 'Eléctrico', emoji: '⚡', description: 'Almacena electricidad en sus mejillas. Mascota oficial de la franquicia.' },
  { id: 39, name: 'Jigglypuff', type: 'Hada', emoji: '🎤', description: 'Su canción hace dormir a cualquiera... y luego se enoja.' },
  { id: 52, name: 'Meowth', type: 'Normal', emoji: '🪙', description: 'Adora los objetos brillantes. Junta monedas por la noche.' },
  { id: 54, name: 'Psyduck', type: 'Agua', emoji: '🦆', description: 'Sufre dolores de cabeza constantes que despiertan poderes psíquicos.' },
  { id: 66, name: 'Machop', type: 'Lucha', emoji: '💪', description: 'Levanta cien veces su propio peso para entrenar todos los días.' },
  { id: 94, name: 'Gengar', type: 'Fantasma', emoji: '👻', description: 'Se esconde en las sombras y se ríe de sus travesuras.' },
  { id: 133, name: 'Eevee', type: 'Normal', emoji: '🦊', description: 'Su código genético inestable le permite evolucionar de muchas formas.' },
  { id: 143, name: 'Snorlax', type: 'Normal', emoji: '😴', description: 'Come 400 kg de comida por día y luego duerme. Un ídolo.' },
  { id: 150, name: 'Mewtwo', type: 'Psíquico', emoji: '🧬', description: 'Creado por ingeniería genética. Increíblemente poderoso.' },
];
