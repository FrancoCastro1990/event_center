import type { EventFiltersProps, EventCategory } from '../types';
import { getCategoryLabel } from '../utils/helpers';

const CATEGORIES: Array<EventCategory | 'all'> = ['all', 'conference', 'workshop', 'concert', 'meetup', 'webinar', 'sports', 'festival'];

export function EventFilters({ selectedCategory, onCategoryChange }: EventFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
            selectedCategory === category
              ? 'bg-gradient-primary text-white shadow-lg hover:shadow-xl scale-105'
              : 'bg-white text-neutral-700 border border-neutral-200 shadow-sm hover:border-primary-300 hover:bg-primary-50 hover:shadow-md hover:scale-105'
          }`}
        >
          <span className={selectedCategory === category ? '' : ''}>
            {category === 'all' ? 'Todos' : getCategoryLabel(category as EventCategory)}
          </span>
        </button>
      ))}
    </div>
  );
}
