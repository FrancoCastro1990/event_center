import { graphql, HttpResponse } from 'msw';
import { mockEventsDetail } from './events-explorer';

/**
 * GraphQL Handlers for Events
 * Provides detailed event information via GraphQL queries
 */
export const eventsGraphQLHandlers = [
  // Query: GetEventById
  graphql.query('GetEventById', ({ variables }) => {
    const { id } = variables as { id: string };
    const event = mockEventsDetail.find(e => e.id === id);

    if (!event) {
      return HttpResponse.json({
        errors: [
          {
            message: 'Event not found',
            extensions: {
              code: 'NOT_FOUND',
            },
          },
        ],
        data: null,
      });
    }

    return HttpResponse.json({
      data: {
        event,
      },
    });
  }),
];
