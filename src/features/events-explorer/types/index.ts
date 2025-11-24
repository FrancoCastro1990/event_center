// Event domain type
export interface Event {
  id: string;
  name: string;
  description: string;
  date: string; // ISO date string
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  location: string;
  venue: string;
  category: EventCategory;
  attendeeCount: number;
  maxAttendees: number;
  price: number; // 0 for free events
  imageUrl: string;
  organizer: string;
  tags: string[];
}

export type EventCategory = 'conference' | 'workshop' | 'concert' | 'meetup' | 'webinar' | 'sports' | 'festival';

// Service interface
export interface IEventsExplorerService {
  getAllEvents(): Promise<Event[]>;
  getEventById(id: string): Promise<Event>;
}

// Component props interfaces
export interface EventCardProps {
  event: Event;
}

export interface EventGridProps {
  events: Event[];
  loading?: boolean;
}

export interface EventFiltersProps {
  selectedCategory: EventCategory | 'all';
  onCategoryChange: (category: EventCategory | 'all') => void;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}
