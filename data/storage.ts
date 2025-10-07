import fs from 'fs';
import path from 'path';
import { Tarea } from '../models/tarea';

const rutaArchivo: string = path.join(__dirname, 'tareas.json');

export function cargarTareas(): Tarea[] {
  if (!fs.existsSync(rutaArchivo)) return [];
  const contenido: string = fs.readFileSync(rutaArchivo, 'utf-8');
  return JSON.parse(contenido) as Tarea[];
}

export function guardarTareas(tareas: Tarea[]): void {
  fs.writeFileSync(rutaArchivo, JSON.stringify(tareas, null, 2), 'utf-8');
}
