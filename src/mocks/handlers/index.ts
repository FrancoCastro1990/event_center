/**
 * MSW Request Handlers
 * Combines all domain-specific handlers into a single array
 */

import { dashboardHandlers } from './dashboard';
import { eventsExplorerHandlers } from './events-explorer';

export const handlers = [
  ...dashboardHandlers,
  ...eventsExplorerHandlers,
];
