"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerTareas = obtenerTareas;
exports.obtenerTareaPorId = obtenerTareaPorId;
exports.agregarTareaRepo = agregarTareaRepo;
exports.actualizarTareaRepo = actualizarTareaRepo;
exports.eliminarTareaRepo = eliminarTareaRepo;
exports.buscarPorTitulo = buscarPorTitulo;
const storage_1 = require("./storage");
let _tareas = (0, storage_1.cargarTareas)();
function obtenerTareas() {
    // devolver copia para evitar modificaciones externas accidentales
    return _tareas.map(t => ({ ...t }));
}
function obtenerTareaPorId(id) {
    return _tareas.find(t => t.id === id);
}
function agregarTareaRepo(tarea) {
    _tareas.push(tarea);
    (0, storage_1.guardarTareas)(_tareas);
}
function actualizarTareaRepo(tarea) {
    const i = _tareas.findIndex(t => t.id === tarea.id);
    if (i !== -1) {
        _tareas[i] = tarea;
        (0, storage_1.guardarTareas)(_tareas);
    }
}
function eliminarTareaRepo(id) {
    const i = _tareas.findIndex(t => t.id === id);
    if (i === -1)
        return null;
    const removed = _tareas.splice(i, 1)[0];
    (0, storage_1.guardarTareas)(_tareas);
    return removed;
}
function buscarPorTitulo(query) {
    return _tareas.filter(t => t.titulo.toLowerCase().includes(query.toLowerCase()));
}
