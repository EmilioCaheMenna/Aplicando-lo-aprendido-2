import { crearTarea } from '../models/tarea';
import { agregarTareaRepo } from '../data/tareas';

export function agregarTarea(datos: Parameters<typeof crearTarea>[0]): void {
  const nueva = crearTarea(datos);
  agregarTareaRepo(nueva);
  console.log('✅ Tarea agregada con éxito.');
}
