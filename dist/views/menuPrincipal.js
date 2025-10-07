"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.menuPrincipal = menuPrincipal;
const terminal_1 = __importDefault(require("../utils/terminal"));
const agregarTarea_1 = require("../controllers/agregarTarea");
const buscarTarea_1 = require("../controllers/buscarTarea");
const verDetalles_1 = require("../controllers/verDetalles");
const eliminarTarea_1 = require("../controllers/eliminarTarea");
const menuVerTareas_1 = require("./menuVerTareas");
const validators_1 = require("../models/validators");
function menuPrincipal() {
    console.log('\n¿Qué deseas hacer?');
    console.log('1. Agregar una Tarea');
    console.log('2. Ver Mis Tareas');
    console.log('3. Buscar una Tarea');
    console.log('4. Eliminar una Tarea');
    console.log('0. Salir');
    terminal_1.default.question('> ', (opcion) => {
        switch (opcion) {
            case '1':
                terminal_1.default.question('Título: ', (titulo) => {
                    terminal_1.default.question('Descripción: ', (descripcion) => {
                        terminal_1.default.question('Dificultad (bajo/medio/alto): ', (dificultad) => {
                            terminal_1.default.question('Estado (pendiente/en curso/terminada): ', (estado) => {
                                terminal_1.default.question('Fecha de vencimiento (YYYY-MM-DD): ', (fechaVencimiento) => {
                                    // parsear/validar inputs usando funciones centralizadas
                                    const dificultadTyped = (0, validators_1.parsearDificultad)(dificultad);
                                    const estadoTyped = (0, validators_1.parsearEstado)(estado);
                                    const fechaParsed = (0, validators_1.parsearFecha)(fechaVencimiento);
                                    (0, agregarTarea_1.agregarTarea)({ titulo, descripcion, dificultad: dificultadTyped, estado: estadoTyped, fechaVencimiento: fechaParsed });
                                    menuPrincipal();
                                });
                            });
                        });
                    });
                });
                break;
            case '2':
                (0, menuVerTareas_1.menuVerTareas)(menuPrincipal);
                break;
            case '3':
                terminal_1.default.question('🔍 Buscar por título: ', (query) => {
                    const resultados = (0, buscarTarea_1.buscarTareaPorTitulo)(query);
                    if (resultados.length === 0) {
                        console.log('❌ No se encontraron tareas.');
                    }
                    else {
                        resultados.forEach((t, i) => console.log(`${i + 1}. ${t.titulo} - ${t.estado}`));
                        terminal_1.default.question('¿Ver detalles de cuál? (número): ', (num) => {
                            const index = parseInt(num);
                            const tarea = resultados[index - 1];
                            if (tarea)
                                (0, verDetalles_1.verDetalles)(tarea);
                            menuPrincipal();
                        });
                    }
                });
                break;
            case '4':
                // obtener lista desde el repositorio para evitar acceso directo al array interno
                const lista = require('../data/tareas').obtenerTareas();
                lista.forEach((t, i) => console.log(`${i + 1}. ${t.titulo}`));
                terminal_1.default.question('¿Cuál deseas eliminar? (número): ', (num) => {
                    const index = parseInt(num);
                    const tarea = lista[index - 1];
                    if (tarea)
                        (0, eliminarTarea_1.eliminarTarea)(tarea.id);
                    menuPrincipal();
                });
                break;
            case '0':
                console.log('👋 ¡Hasta luego!');
                terminal_1.default.close();
                break;
            default:
                console.log('❌ Opción inválida.');
                menuPrincipal();
        }
    });
}
