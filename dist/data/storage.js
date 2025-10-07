"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cargarTareas = cargarTareas;
exports.guardarTareas = guardarTareas;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const rutaArchivo = path_1.default.join(__dirname, 'tareas.json');
function cargarTareas() {
    if (!fs_1.default.existsSync(rutaArchivo))
        return [];
    const contenido = fs_1.default.readFileSync(rutaArchivo, 'utf-8');
    return JSON.parse(contenido);
}
function guardarTareas(tareas) {
    fs_1.default.writeFileSync(rutaArchivo, JSON.stringify(tareas, null, 2), 'utf-8');
}
