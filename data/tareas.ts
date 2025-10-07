import { cargarTareas, guardarTareas } from './storage';
import { Tarea } from '../models/tarea';

let _tareas: Tarea[] = cargarTareas();

export function obtenerTareas(): Tarea[] {
	// devolver copia para evitar modificaciones externas accidentales
	return _tareas.map(t => ({ ...t }));
}

export function obtenerTareaPorId(id: number): Tarea | undefined {
	return _tareas.find(t => t.id === id);
}

export function agregarTareaRepo(tarea: Tarea): void {
	_tareas.push(tarea);
	guardarTareas(_tareas);
}

export function actualizarTareaRepo(tarea: Tarea): void {
	const i = _tareas.findIndex(t => t.id === tarea.id);
	if (i !== -1) {
		_tareas[i] = tarea;
		guardarTareas(_tareas);
	}
}

export function eliminarTareaRepo(id: number): Tarea | null {
	const i = _tareas.findIndex(t => t.id === id);
	if (i === -1) return null;
	const removed = _tareas.splice(i, 1)[0];
	guardarTareas(_tareas);
	return removed;
}

export function buscarPorTitulo(query: string): Tarea[] {
	return _tareas.filter(t => t.titulo.toLowerCase().includes(query.toLowerCase()));
}
