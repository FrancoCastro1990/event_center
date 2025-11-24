import { Calendar, MapPin, Users, Clock, Tag } from 'lucide-react';
import type { EventCardProps } from '../types';
import { formatEventDate, formatEventTime, formatPrice, getCategoryLabel, getCategoryColor } from '../utils/helpers';

export function EventCard({ event }: EventCardProps) {
  const attendancePercentage = (event.attendeeCount / event.maxAttendees) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 border border-neutral-200 overflow-hidden group hover:scale-[1.02] animate-scale-in">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.imageUrl}
          alt={event.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm shadow-md ${getCategoryColor(event.category)}`}>
          {getCategoryLabel(event.category)}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-neutral-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors duration-200">{event.name}</h3>
        <p className="text-neutral-600 text-sm mb-4 line-clamp-2">{event.description}</p>

        {/* Event Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-neutral-600 text-sm">
            <Calendar className="w-4 h-4 text-primary-600" />
            <span>{formatEventDate(event.date)}</span>
          </div>

          <div className="flex items-center gap-2 text-neutral-600 text-sm">
            <Clock className="w-4 h-4 text-primary-600" />
            <span>{formatEventTime(event.startTime)} - {formatEventTime(event.endTime)}</span>
          </div>

          <div className="flex items-center gap-2 text-neutral-600 text-sm">
            <MapPin className="w-4 h-4 text-primary-600" />
            <span>{event.venue}, {event.location}</span>
          </div>

          <div className="flex items-center gap-2 text-neutral-600 text-sm">
            <Users className="w-4 h-4 text-primary-600" />
            <span>{event.attendeeCount} / {event.maxAttendees} asistentes ({attendancePercentage.toFixed(0)}%)</span>
          </div>
        </div>

        {/* Tags */}
        {event.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {event.tags.map((tag) => (
              <span key={tag} className="flex items-center gap-1 px-2 py-1 bg-secondary-50 text-secondary-700 rounded-lg text-xs font-medium border border-secondary-100 hover:bg-secondary-100 transition-colors duration-200">
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
          <div className="flex flex-col">
            <span className="text-xs text-neutral-500 mb-0.5">Precio</span>
            <span className="text-lg font-bold text-gradient-accent">{formatPrice(event.price)}</span>
          </div>
          <button className="px-4 py-2 bg-gradient-primary hover:shadow-lg text-white rounded-xl transition-all duration-200 font-medium text-sm hover:scale-105 shadow-md">
            Ver Detalles
          </button>
        </div>
      </div>
    </div>
  );
}
