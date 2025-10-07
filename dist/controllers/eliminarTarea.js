"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.eliminarTarea = eliminarTarea;
const tareas_1 = require("../data/tareas");
function eliminarTarea(id) {
    const eliminada = (0, tareas_1.eliminarTareaRepo)(id);
    if (!eliminada) {
        console.log('❌ Tarea no encontrada.');
        return;
    }
    console.log(`🗑️ Tarea "${eliminada.titulo}" eliminada con éxito.`);
}
