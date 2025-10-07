"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agregarTarea = agregarTarea;
const tarea_1 = require("../models/tarea");
const tareas_1 = require("../data/tareas");
function agregarTarea(datos) {
    const nueva = (0, tarea_1.crearTarea)(datos);
    (0, tareas_1.agregarTareaRepo)(nueva);
    console.log('✅ Tarea agregada con éxito.');
}
