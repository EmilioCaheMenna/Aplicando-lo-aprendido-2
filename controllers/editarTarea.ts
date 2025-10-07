import { obtenerTareaPorId, actualizarTareaRepo } from '../data/tareas';
import { Tarea } from '../models/tarea';
import { actualizarTarea } from '../models/tarea';

export function editarTarea(id: number, nuevosDatos: Partial<Tarea>): void {
  const tarea = obtenerTareaPorId(id);
  if (!tarea) {
    console.log('❌ Tarea no encontrada.');
    return;
  }

  const actualizada = actualizarTarea(tarea, nuevosDatos);
  actualizarTareaRepo(actualizada);
  console.log('✏️ Tarea editada exitosamente.');
}
