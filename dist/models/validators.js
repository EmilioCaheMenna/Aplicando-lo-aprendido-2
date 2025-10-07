"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsearDificultad = parsearDificultad;
exports.parsearEstado = parsearEstado;
exports.parsearFecha = parsearFecha;
function parsearDificultad(input) {
    if (!input)
        return undefined;
    const v = input.trim().toLowerCase();
    if (v === 'bajo')
        return 'bajo';
    if (v === 'medio')
        return 'medio';
    if (v === 'alto')
        return 'alto';
    return undefined;
}
function parsearEstado(input) {
    if (!input)
        return undefined;
    const v = input.trim().toLowerCase();
    if (v === 'pendiente')
        return 'pendiente';
    if (v === 'en curso' || v === 'encurso' || v === 'en_curso')
        return 'en curso';
    if (v === 'terminada' || v === 'terminado')
        return 'terminada';
    return undefined;
}
function parsearFecha(input) {
    if (!input)
        return null;
    const d = new Date(input);
    return isNaN(d.getTime()) ? null : d.toISOString();
}
