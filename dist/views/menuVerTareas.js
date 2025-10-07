"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.menuVerTareas = menuVerTareas;
const terminal_1 = __importDefault(require("../utils/terminal"));
const verTareas_1 = require("../controllers/verTareas");
const verDetalles_1 = require("../controllers/verDetalles");
function menuVerTareas(callbackVolver) {
    console.log('\n¿Qué tareas deseas ver?');
    console.log('1. Todas');
    console.log('2. Pendientes');
    console.log('3. En curso');
    console.log('4. Terminadas');
    console.log('0. Volver');
    terminal_1.default.question('> ', (opcion) => {
        let filtro = '';
        switch (opcion) {
            case '1':
                filtro = 'todas';
                break;
            case '2':
                filtro = 'pendientes';
                break;
            case '3':
                filtro = 'en curso';
                break;
            case '4':
                filtro = 'terminada';
                break;
            case '0':
                callbackVolver();
                return;
            default:
                console.log('❌ Opción inválida.');
                return menuVerTareas(callbackVolver);
        }
        const lista = (0, verTareas_1.verTareas)(filtro);
        if (lista.length === 0) {
            console.log('📭 No hay tareas para mostrar.');
            return menuVerTareas(callbackVolver);
        }
        terminal_1.default.question('\n¿Deseas ver los detalles de alguna?\nIntroduce el número para verlo o 0 para volver.\n> ', (num) => {
            const index = parseInt(num);
            if (index === 0)
                return menuVerTareas(callbackVolver);
            const tarea = lista[index - 1];
            if (tarea) {
                (0, verDetalles_1.verDetalles)(tarea);
            }
            else {
                console.log('❌ Número inválido.');
            }
            menuVerTareas(callbackVolver);
        });
    });
}
