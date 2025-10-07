"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.crearTarea = crearTarea;
exports.actualizarTarea = actualizarTarea;
function crearTarea(datos) {
    return {
        id: generarID(),
        titulo: datos.titulo,
        descripcion: datos.descripcion || '',
        archivo: datos.archivo || null,
        fechaCreacion: new Date(),
        fechaActualizacion: null,
        fechaVencimiento: datos.fechaVencimiento ? new Date(datos.fechaVencimiento) : null,
        fechaFinalizacion: null,
        finalizada: datos.estado === 'terminada',
        dificultad: datos.dificultad || 'medio',
        estado: datos.estado || 'pendiente',
    };
}
function actualizarTarea(tarea, datos) {
    const actualizada = {
        ...tarea,
        ...datos,
        fechaActualizacion: new Date(),
        finalizada: datos.estado === 'terminada' ? true : tarea.finalizada,
        fechaFinalizacion: datos.estado === 'terminada' ? new Date() : tarea.fechaFinalizacion,
    };
    return actualizada;
}
function generarID() {
    return Math.floor(Math.random() * 100000);
}
