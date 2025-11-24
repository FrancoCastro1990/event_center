import type { EventCategory } from '../types';

export const formatEventDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  return date.toLocaleDateString('es-ES', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const formatEventTime = (time: string): string => {
  return time; // Already in HH:MM format
};

export const formatPrice = (price: number): string => {
  if (price === 0) return 'Gratis';
  return `$${price.toLocaleString('es-ES')}`;
};

export const getCategoryLabel = (category: EventCategory): string => {
  const labels: Record<EventCategory, string> = {
    conference: 'Conferencia',
    workshop: 'Taller',
    concert: 'Concierto',
    meetup: 'Encuentro',
    webinar: 'Webinar',
    sports: 'Deportes',
    festival: 'Festival',
  };
  return labels[category];
};

export const getCategoryColor = (category: EventCategory): string => {
  const colors: Record<EventCategory, string> = {
    conference: 'bg-primary-100 text-primary-700',
    workshop: 'bg-secondary-100 text-secondary-700',
    concert: 'bg-accent-100 text-accent-700',
    meetup: 'bg-success-100 text-success-700',
    webinar: 'bg-warning-100 text-warning-700',
    sports: 'bg-error-100 text-error-700',
    festival: 'bg-fuchsia-100 text-fuchsia-700',
  };
  return colors[category];
};
