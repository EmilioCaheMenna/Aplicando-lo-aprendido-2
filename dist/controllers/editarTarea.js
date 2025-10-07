"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.editarTarea = editarTarea;
const tareas_1 = require("../data/tareas");
const tarea_1 = require("../models/tarea");
function editarTarea(id, nuevosDatos) {
    const tarea = (0, tareas_1.obtenerTareaPorId)(id);
    if (!tarea) {
        console.log('❌ Tarea no encontrada.');
        return;
    }
    const actualizada = (0, tarea_1.actualizarTarea)(tarea, nuevosDatos);
    (0, tareas_1.actualizarTareaRepo)(actualizada);
    console.log('✏️ Tarea editada exitosamente.');
}
