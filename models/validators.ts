export function parsearDificultad(input: string | undefined): 'bajo' | 'medio' | 'alto' | undefined {
  if (!input) return undefined;
  const v = input.trim().toLowerCase();
  if (v === 'bajo') return 'bajo';
  if (v === 'medio') return 'medio';
  if (v === 'alto') return 'alto';
  return undefined;
}

export function parsearEstado(input: string | undefined): 'pendiente' | 'en curso' | 'terminada' | undefined {
  if (!input) return undefined;
  const v = input.trim().toLowerCase();
  if (v === 'pendiente') return 'pendiente';
  if (v === 'en curso' || v === 'encurso' || v === 'en_curso') return 'en curso';
  if (v === 'terminada' || v === 'terminado') return 'terminada';
  return undefined;
}

export function parsearFecha(input: string | undefined): string | null {
  if (!input) return null;
  const d = new Date(input);
  return isNaN(d.getTime()) ? null : d.toISOString();
}
