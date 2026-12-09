export function formatDatePt(isoDate: string | null): string {
  if (!isoDate) return 'Sem prazo';
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

export function todayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function daysLabel(days: number): string {
  if (days < 0) return `Vencida há ${Math.abs(days)} ${Math.abs(days) === 1 ? 'dia' : 'dias'}`;
  if (days === 0) return 'Vence hoje';
  return `Faltam ${days} ${days === 1 ? 'dia' : 'dias'}`;
}
