import { Tag } from 'lucide-react';
import type { EventDetailGQL } from '../graphql/types';

interface EventDetailTagsProps {
  event: EventDetailGQL;
}

export function EventDetailTags({ event }: EventDetailTagsProps) {
  if (event.tags.length === 0) return null;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-neutral-200">
      <h2 className="text-2xl font-bold text-neutral-900 mb-4">Etiquetas</h2>
      <div className="flex flex-wrap gap-2">
        {event.tags.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary-50 text-secondary-700 rounded-lg text-sm font-medium border border-secondary-100 hover:bg-secondary-100 transition-colors duration-200"
          >
            <Tag className="w-4 h-4" />
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
