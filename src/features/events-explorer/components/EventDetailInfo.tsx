import { Calendar, Clock, MapPin, Building, User } from 'lucide-react';
import type { EventDetailGQL } from '../graphql/types';
import { formatEventDate, formatEventTime } from '../utils/helpers';

interface EventDetailInfoProps {
  event: EventDetailGQL;
}

export function EventDetailInfo({ event }: EventDetailInfoProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-2xl shadow-md border border-neutral-200">
      {/* Date */}
      <div className="flex items-start gap-3">
        <div className="p-2 bg-primary-50 rounded-lg">
          <Calendar className="w-5 h-5 text-primary-600" />
        </div>
        <div>
          <p className="text-xs text-neutral-500 font-medium uppercase">Fecha</p>
          <p className="text-neutral-900 font-medium">{formatEventDate(event.date)}</p>
        </div>
      </div>

      {/* Time */}
      <div className="flex items-start gap-3">
        <div className="p-2 bg-primary-50 rounded-lg">
          <Clock className="w-5 h-5 text-primary-600" />
        </div>
        <div>
          <p className="text-xs text-neutral-500 font-medium uppercase">Horario</p>
          <p className="text-neutral-900 font-medium">
            {formatEventTime(event.startTime)} - {formatEventTime(event.endTime)}
          </p>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-start gap-3">
        <div className="p-2 bg-primary-50 rounded-lg">
          <MapPin className="w-5 h-5 text-primary-600" />
        </div>
        <div>
          <p className="text-xs text-neutral-500 font-medium uppercase">Ubicación</p>
          <p className="text-neutral-900 font-medium">{event.location}</p>
        </div>
      </div>

      {/* Venue */}
      <div className="flex items-start gap-3">
        <div className="p-2 bg-primary-50 rounded-lg">
          <Building className="w-5 h-5 text-primary-600" />
        </div>
        <div>
          <p className="text-xs text-neutral-500 font-medium uppercase">Lugar</p>
          <p className="text-neutral-900 font-medium">{event.venue}</p>
        </div>
      </div>

      {/* Organizer */}
      <div className="flex items-start gap-3 md:col-span-2">
        <div className="p-2 bg-primary-50 rounded-lg">
          <User className="w-5 h-5 text-primary-600" />
        </div>
        <div>
          <p className="text-xs text-neutral-500 font-medium uppercase">Organizador</p>
          <p className="text-neutral-900 font-medium">{event.organizer}</p>
        </div>
      </div>
    </div>
  );
}
