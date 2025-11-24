// Event category type
export type EventCategory = 'conference' | 'workshop' | 'concert' | 'meetup' | 'webinar' | 'sports' | 'festival';

/**
 * Event Summary (REST API)
 * Basic event information for listing and grid display
 * Returned by GET /api/events
 */
export interface EventSummary {
  id: string;
  name: string;
  date: string; // ISO date string
  location: string;
  category: EventCategory;
  imageUrl: string;
  price: number; // 0 for free events
}

/**
 * Event Detail (GraphQL API)
 * Complete event information including organizer, attendees, and description
 * Returned by GraphQL GetEventById query
 */
export interface EventDetail {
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

/**
 * @deprecated Use EventDetail instead. Kept for backward compatibility.
 */
export type Event = EventDetail;

// Service interface
export interface IEventsExplorerService {
  getAllEvents(): Promise<EventSummary[]>;
  getEventById(id: string): Promise<EventDetail>;
}

// Component props interfaces
export interface EventCardProps {
  event: EventSummary;
}

export interface EventGridProps {
  events: EventSummary[];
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
