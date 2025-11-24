/**
 * Dashboard Feature - Custom Hook
 * Encapsulates dashboard data fetching logic
 */

import { useQuery } from '@tanstack/react-query';
import type { IDashboardService } from '../services/DashboardService';
import { dashboardQueryOptions } from '../queries/options';

export function useDashboard(service: IDashboardService) {
  return useQuery(dashboardQueryOptions(service));
}
