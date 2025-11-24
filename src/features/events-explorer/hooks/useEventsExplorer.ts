import { useQuery } from '@tanstack/react-query';
import { createEventsExplorerQueryOptions } from '../queries/options';
import type { IEventsExplorerService } from '../types';

export const useEventsExplorer = (service: IEventsExplorerService) => {
  const queries = createEventsExplorerQueryOptions(service);
  const { data: events = [], isLoading, isError, error } = useQuery(queries.all());

  return {
    events,
    loading: isLoading,
    error: isError ? error : null
  };
};
