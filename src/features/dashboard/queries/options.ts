/**
 * Dashboard Feature - React Query Options
 * Query configuration with dependency injection
 */

import { queryOptions } from '@tanstack/react-query';
import type { IDashboardService } from '../services/DashboardService';
import { dashboardKeys } from './keys';

export const dashboardQueryOptions = (service: IDashboardService) =>
  queryOptions({
    queryKey: dashboardKeys.data(),
    queryFn: () => service.getDashboardData(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
