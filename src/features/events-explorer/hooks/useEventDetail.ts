import { useQuery } from '@apollo/client/react';
import { GET_EVENT_BY_ID } from '../graphql/queries';
import type { GetEventByIdResponse, GetEventByIdVariables } from '../graphql/types';

/**
 * Custom hook for fetching event details via GraphQL
 * @param id - Event ID to fetch
 * @returns Apollo useQuery result with event data, loading, and error states
 */
export function useEventDetail(id: string) {
  return useQuery<GetEventByIdResponse, GetEventByIdVariables>(GET_EVENT_BY_ID, {
    variables: { id },
    skip: !id, // Don't run query if no ID provided
  });
}
