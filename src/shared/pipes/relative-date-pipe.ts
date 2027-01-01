import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'relativeDate',
})
export class RelativeDatePipe implements PipeTransform {
  transform(value: Date | string | number | null | undefined): string {
    const rawValue = value;

    if (!rawValue) return '';

    const date = rawValue instanceof Date ? rawValue : new Date(rawValue);

    if (isNaN(date.getTime())) return '';

    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMin / 60);

    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const diffDays = Math.round(
      (startOfToday.getTime() - startOfDate.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (diffMin < 1) return 'hace un momento';
    if (diffMin < 60) return `hace ${diffMin} min`;
    if (diffDays === 0) return diffHours < 6 ? `hace ${diffHours} h` : 'hoy';
    if (diffDays === 1) return 'ayer';
    if (diffDays > 1 && diffDays < 7) return `hace ${diffDays} días`;

    const sameYear = date.getFullYear() === now.getFullYear();
    return new Intl.DateTimeFormat('es', {
      day: 'numeric',
      month: 'short',
      ...(sameYear ? {} : { year: 'numeric' }),
    })
      .format(date)
      .replace('.', '');
  }
}
