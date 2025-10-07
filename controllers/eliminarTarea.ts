import { eliminarTareaRepo } from '../data/tareas';

export function eliminarTarea(id: number): void {
  const eliminada = eliminarTareaRepo(id);
  if (!eliminada) {
    console.log('❌ Tarea no encontrada.');
    return;
  }
  console.log(`🗑️ Tarea "${eliminada.titulo}" eliminada con éxito.`);
}
