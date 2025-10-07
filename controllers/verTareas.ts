import { obtenerTareas } from '../data/tareas';
import { Tarea } from '../models/tarea';

export function verTareas(filtro: string = 'todas'): Tarea[] {
  const todas = obtenerTareas();
  let resultado: Tarea[] = todas;

  if (filtro === 'pendientes') {
    resultado = todas.filter(t => t.estado === 'pendiente');
  }
  if (filtro === 'en curso') {
    resultado = todas.filter(t => t.estado === 'en curso');
  }
  if (filtro === 'terminada') {
    resultado = todas.filter(t => t.estado === 'terminada');
  }

  resultado.forEach((t, i) => {
    console.log(`${i + 1}. ${t.titulo}`);
  });

  return resultado;
}
