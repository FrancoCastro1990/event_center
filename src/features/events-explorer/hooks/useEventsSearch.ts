import { useState, useMemo } from 'react';
import type { Event } from '../types';

export const useEventsSearch = (events: Event[]) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = useMemo(() => {
    if (!searchTerm.trim()) return events;

    const lowerSearch = searchTerm.toLowerCase();
    return events.filter(event =>
      event.name.toLowerCase().includes(lowerSearch) ||
      event.description.toLowerCase().includes(lowerSearch) ||
      event.location.toLowerCase().includes(lowerSearch) ||
      event.venue.toLowerCase().includes(lowerSearch) ||
      event.organizer.toLowerCase().includes(lowerSearch) ||
      event.tags.some(tag => tag.toLowerCase().includes(lowerSearch))
    );
  }, [events, searchTerm]);

  return { searchTerm, setSearchTerm, filteredEvents };
};
