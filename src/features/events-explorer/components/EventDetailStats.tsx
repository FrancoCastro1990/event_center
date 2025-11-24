import { Users, DollarSign } from 'lucide-react';
import type { EventDetailGQL } from '../graphql/types';
import { formatPrice } from '../utils/helpers';

interface EventDetailStatsProps {
  event: EventDetailGQL;
}

export function EventDetailStats({ event }: EventDetailStatsProps) {
  const attendancePercentage = (event.attendeeCount / event.maxAttendees) * 100;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-neutral-200 space-y-6">
      {/* Attendance */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-bold text-neutral-900">Asistentes Confirmados</h3>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-bold text-primary-600">{event.attendeeCount}</span>
          <span className="text-neutral-600">de {event.maxAttendees}</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-neutral-200 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-primary transition-all duration-300 rounded-full"
            style={{ width: `${Math.min(attendancePercentage, 100)}%` }}
          />
        </div>
        <p className="text-sm text-neutral-500 mt-2">{attendancePercentage.toFixed(0)}% de capacidad</p>
      </div>

      {/* Price */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <DollarSign className="w-5 h-5 text-accent-600" />
          <h3 className="text-lg font-bold text-neutral-900">Precio</h3>
        </div>
        <p className="text-3xl font-bold text-gradient-accent">{formatPrice(event.price)}</p>
      </div>
    </div>
  );
}
