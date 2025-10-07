"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buscarTareaPorTitulo = buscarTareaPorTitulo;
const tareas_1 = require("../data/tareas");
function buscarTareaPorTitulo(query) {
    return (0, tareas_1.buscarPorTitulo)(query);
}
