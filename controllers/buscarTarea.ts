import { buscarPorTitulo } from '../data/tareas';
import { Tarea } from '../models/tarea';

export function buscarTareaPorTitulo(query: string): Tarea[] {
  return buscarPorTitulo(query);
}
