/**
 * MSW Request Handlers
 * Combines all domain-specific handlers into a single array
 * Supports both REST (http) and GraphQL (graphql) handlers
 */

import { dashboardHandlers } from './dashboard';
import { eventsExplorerHandlers } from './events-explorer';
import { eventsGraphQLHandlers } from './events-graphql';

export const handlers = [
  ...dashboardHandlers,
  ...eventsExplorerHandlers,
  ...eventsGraphQLHandlers,
];
