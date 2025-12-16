import { format, parseISO, isToday, isTomorrow, isPast, addDays } from 'date-fns';
import { es } from 'date-fns/locale';

export const formatDate = (date: string | Date, formatStr: string = 'dd/MM/yyyy'): string => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  return format(parsedDate, formatStr, { locale: es });
};

export const formatDateLong = (date: string | Date): string => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  return format(parsedDate, "EEEE d 'de' MMMM", { locale: es });
};

export const formatTime = (time: string): string => {
  // Convert HH:mm:ss to HH:mm
  return time.substring(0, 5);
};

export const isDatePast = (date: string | Date): boolean => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  return isPast(parsedDate);
};

export const isDateToday = (date: string | Date): boolean => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  return isToday(parsedDate);
};

export const isDateTomorrow = (date: string | Date): boolean => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  return isTomorrow(parsedDate);
};

export const getDateLabel = (date: string | Date): string => {
  if (isDateToday(date)) return 'Hoy';
  if (isDateTomorrow(date)) return 'Mañana';
  return formatDateLong(date);
};

export const getNextDays = (count: number): Date[] => {
  const days: Date[] = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    days.push(addDays(today, i));
  }
  return days;
};

export const getDayName = (dayOfWeek: number): string => {
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  return days[dayOfWeek];
};
