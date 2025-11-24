/**
 * MSW Request Handlers
 * Combines all domain-specific handlers into a single array
 */

import { dashboardHandlers } from './dashboard';

export const handlers = [...dashboardHandlers];
