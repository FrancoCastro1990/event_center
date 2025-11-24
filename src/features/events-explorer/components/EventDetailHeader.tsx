import type { EventDetailGQL } from '../graphql/types';
import { getCategoryLabel, getCategoryColor } from '../utils/helpers';

interface EventDetailHeaderProps {
  event: EventDetailGQL;
}

export function EventDetailHeader({ event }: EventDetailHeaderProps) {
  return (
    <div className="relative">
      {/* Hero Image */}
      <div className="relative h-64 md:h-96 overflow-hidden rounded-2xl">
        <img
          src={event.imageUrl}
          alt={event.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/40 to-transparent" />

        {/* Category Badge */}
        <div className={`absolute top-6 right-6 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm shadow-lg ${getCategoryColor(event.category)}`}>
          {getCategoryLabel(event.category)}
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 text-gradient-primary drop-shadow-lg">
            {event.name}
          </h1>
        </div>
      </div>
    </div>
  );
}
