import type { EventSummary, EventDetail, IEventsExplorerService } from '../types';

/**
 * Events Explorer Service
 * Handles REST API calls for event data
 *
 * Note: This service returns EventSummary[] for listing (basic fields only).
 * For full event details, use GraphQL GetEventById query instead.
 */
export class EventsExplorerService implements IEventsExplorerService {
  private readonly baseUrl: string;

  constructor(baseUrl: string = '/api') {
    this.baseUrl = baseUrl;
  }

  /**
   * Get all events (summary data only)
   * Returns basic event information for listing and grid display
   */
  async getAllEvents(): Promise<EventSummary[]> {
    try {
      const response = await fetch(`${this.baseUrl}/events`);
      if (!response.ok) {
        throw new Error(`Failed to fetch events: ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  }

  /**
   * Get event by ID (full detail data)
   * @deprecated Use GraphQL GetEventById query instead for better performance
   */
  async getEventById(id: string): Promise<EventDetail> {
    try {
      const response = await fetch(`${this.baseUrl}/events/${id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch event: ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error(`Error fetching event ${id}:`, error);
      throw error;
    }
  }
}
