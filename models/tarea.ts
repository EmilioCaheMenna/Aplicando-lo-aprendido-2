export interface Tarea {
  id: number;
  titulo: string;
  descripcion: string;
  archivo: string | null;
  fechaCreacion: Date;
  fechaActualizacion: Date | null;
  fechaVencimiento: Date | null;
  fechaFinalizacion: Date | null;
  finalizada: boolean;
  dificultad: 'bajo' | 'medio' | 'alto';
  estado: 'pendiente' | 'en curso' | 'terminada';
}

export function crearTarea(datos: {
  titulo: string;
  descripcion?: string;
  archivo?: string | null;
  dificultad?: 'bajo' | 'medio' | 'alto';
  estado?: 'pendiente' | 'en curso' | 'terminada';
  fechaVencimiento?: string | null;
}): Tarea {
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

export function actualizarTarea(tarea: Tarea, datos: Partial<Tarea>): Tarea {
  const actualizada: Tarea = {
    ...tarea,
    ...datos,
    fechaActualizacion: new Date(),
    finalizada: datos.estado === 'terminada' ? true : tarea.finalizada,
    fechaFinalizacion: datos.estado === 'terminada' ? new Date() : tarea.fechaFinalizacion,
  };
  return actualizada;
}

function generarID(): number {
  return Math.floor(Math.random() * 100000);
}
