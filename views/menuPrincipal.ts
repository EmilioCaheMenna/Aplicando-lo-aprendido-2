import rl from '../utils/terminal';
import { agregarTarea } from '../controllers/agregarTarea';
import { buscarTareaPorTitulo } from '../controllers/buscarTarea';
import { verDetalles } from '../controllers/verDetalles';
import { eliminarTarea } from '../controllers/eliminarTarea';
import { menuVerTareas } from './menuVerTareas';
import { parsearDificultad, parsearEstado, parsearFecha } from '../models/validators';

export function menuPrincipal(): void {
  console.log('\n¿Qué deseas hacer?');
  console.log('1. Agregar una Tarea');
  console.log('2. Ver Mis Tareas');
  console.log('3. Buscar una Tarea');
  console.log('4. Eliminar una Tarea');
  console.log('0. Salir');

  rl.question('> ', (opcion: string) => {
    switch (opcion) {
      case '1':
        rl.question('Título: ', (titulo: string) => {
          rl.question('Descripción: ', (descripcion: string) => {
            rl.question('Dificultad (bajo/medio/alto): ', (dificultad: string) => {
              rl.question('Estado (pendiente/en curso/terminada): ', (estado: string) => {
                rl.question('Fecha de vencimiento (YYYY-MM-DD): ', (fechaVencimiento: string) => {
                  // parsear/validar inputs usando funciones centralizadas
                  const dificultadTyped = parsearDificultad(dificultad);
                  const estadoTyped = parsearEstado(estado);
                  const fechaParsed = parsearFecha(fechaVencimiento);
                  agregarTarea({ titulo, descripcion, dificultad: dificultadTyped, estado: estadoTyped, fechaVencimiento: fechaParsed });
                  menuPrincipal();
                });
              });
            });
          });
        });
        break;

      case '2':
        menuVerTareas(menuPrincipal);
        break;

      case '3':
        rl.question('🔍 Buscar por título: ', (query: string) => {
          const resultados = buscarTareaPorTitulo(query);
          if (resultados.length === 0) {
            console.log('❌ No se encontraron tareas.');
          } else {
            resultados.forEach((t, i) => console.log(`${i + 1}. ${t.titulo} - ${t.estado}`));
            rl.question('¿Ver detalles de cuál? (número): ', (num: string) => {
              const index = parseInt(num);
              const tarea = resultados[index - 1];
              if (tarea) verDetalles(tarea);
              menuPrincipal();
            });
          }
        });
        break;

      case '4':
        // obtener lista desde el repositorio para evitar acceso directo al array interno
        const lista = require('../data/tareas').obtenerTareas() as any[];
        lista.forEach((t, i) => console.log(`${i + 1}. ${t.titulo}`));
        rl.question('¿Cuál deseas eliminar? (número): ', (num: string) => {
          const index = parseInt(num);
          const tarea = lista[index - 1];
          if (tarea) eliminarTarea(tarea.id);
          menuPrincipal();
        });
        break;

      case '0':
        console.log('👋 ¡Hasta luego!');
        rl.close();
        break;

      default:
        console.log('❌ Opción inválida.');
        menuPrincipal();
    }
  });
}
