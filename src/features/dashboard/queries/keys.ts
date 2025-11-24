/**
 * Dashboard Feature - React Query Keys Factory
 * Centralized query key management following best practices
 */

export const dashboardKeys = {
  all: ['dashboard'] as const,
  data: () => [...dashboardKeys.all, 'data'] as const,
};
