"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verTareas = verTareas;
const tareas_1 = require("../data/tareas");
function verTareas(filtro = 'todas') {
    const todas = (0, tareas_1.obtenerTareas)();
    let resultado = todas;
    if (filtro === 'pendientes') {
        resultado = todas.filter(t => t.estado === 'pendiente');
    }
    if (filtro === 'en curso') {
        resultado = todas.filter(t => t.estado === 'en curso');
    }
    if (filtro === 'terminada') {
        resultado = todas.filter(t => t.estado === 'terminada');
    }
    resultado.forEach((t, i) => {
        console.log(`${i + 1}. ${t.titulo}`);
    });
    return resultado;
}
