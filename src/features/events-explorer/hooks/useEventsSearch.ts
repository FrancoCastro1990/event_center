import { useState, useMemo } from 'react';
import type { EventSummary } from '../types';

export const useEventsSearch = (events: EventSummary[]) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = useMemo(() => {
    if (!searchTerm.trim()) return events;

    const lowerSearch = searchTerm.toLowerCase();
    return events.filter(event =>
      event.name.toLowerCase().includes(lowerSearch) ||
      event.location.toLowerCase().includes(lowerSearch)
    );
  }, [events, searchTerm]);

  return { searchTerm, setSearchTerm, filteredEvents };
};
