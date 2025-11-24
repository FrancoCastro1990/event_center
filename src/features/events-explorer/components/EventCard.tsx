import { Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { EventCardProps } from '../types';
import { formatEventDate, formatPrice, getCategoryLabel, getCategoryColor } from '../utils/helpers';

export function EventCard({ event }: EventCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 border border-neutral-200 overflow-hidden group hover:ring-2 hover:ring-primary-200/50 hover:brightness-[1.02] animate-scale-in">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.imageUrl}
          alt={event.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm shadow-md ${getCategoryColor(event.category)}`}>
          {getCategoryLabel(event.category)}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-neutral-900 mb-4 line-clamp-2 group-hover:text-primary-600 transition-colors duration-200">{event.name}</h3>

        {/* Event Details */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-neutral-600 text-sm">
            <Calendar className="w-4 h-4 text-primary-600" />
            <span>{formatEventDate(event.date)}</span>
          </div>

          <div className="flex items-center gap-2 text-neutral-600 text-sm">
            <MapPin className="w-4 h-4 text-primary-600" />
            <span>{event.location}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
          <div className="flex flex-col">
            <span className="text-xs text-neutral-500 mb-0.5">Precio</span>
            <span className="text-lg font-bold text-gradient-accent">{formatPrice(event.price)}</span>
          </div>
          <Link
            to={`/events/${event.id}`}
            className="px-4 py-2 bg-gradient-primary hover:shadow-xl hover:brightness-110 hover:ring-2 hover:ring-white/30 text-white rounded-xl transition-all duration-200 font-medium text-sm shadow-md"
          >
            Ver Detalles
          </Link>
        </div>
      </div>
    </div>
  );
}
