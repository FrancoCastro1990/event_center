import { queryOptions } from '@tanstack/react-query';
import { eventsExplorerKeys } from './keys';
import type { IEventsExplorerService } from '../types';

export const createEventsExplorerQueryOptions = (service: IEventsExplorerService) => ({
  all: () => queryOptions({
    queryKey: eventsExplorerKeys.list(),
    queryFn: () => service.getAllEvents(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  }),

  detail: (id: string) => queryOptions({
    queryKey: eventsExplorerKeys.detail(id),
    queryFn: () => service.getEventById(id),
    staleTime: 1000 * 60 * 5, // 5 minutes
  }),
});
