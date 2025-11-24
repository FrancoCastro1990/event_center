import { useState, useMemo } from 'react';
import type { Event, EventCategory } from '../types';

export const useEventsFilter = (events: Event[]) => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'all'>('all');

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'all') return events;
    return events.filter(event => event.category === selectedCategory);
  }, [events, selectedCategory]);

  return {
    selectedCategory,
    setSelectedCategory,
    filteredEvents
  };
};
