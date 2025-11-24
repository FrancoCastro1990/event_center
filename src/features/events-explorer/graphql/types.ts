import type { EventCategory } from '../types';

/**
 * GraphQL Event Detail Type
 * Represents the complete event data structure returned by GraphQL queries
 */
export interface EventDetailGQL {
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
 * GraphQL Query Response for GetEventById
 */
export interface GetEventByIdResponse {
  event: EventDetailGQL | null;
}

/**
 * GraphQL Query Variables for GetEventById
 */
export interface GetEventByIdVariables {
  id: string;
}
