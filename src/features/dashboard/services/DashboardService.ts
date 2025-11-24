/**
 * Dashboard Feature - Service Layer
 * Handles data fetching and business logic
 */

import type { DashboardData } from '../types';

/**
 * Dashboard Service Interface
 * Defines the contract for dashboard data operations
 */
export interface IDashboardService {
  getDashboardData(): Promise<DashboardData>;
}

/**
 * Dashboard Service Implementation
 * Fetches dashboard data from API
 */
export class DashboardService implements IDashboardService {
  private readonly baseUrl: string;

  constructor(baseUrl: string = '/api') {
    this.baseUrl = baseUrl;
  }

  async getDashboardData(): Promise<DashboardData> {
    const response = await fetch(`${this.baseUrl}/dashboard`);

    if (!response.ok) {
      throw new Error(`Failed to fetch dashboard data: ${response.statusText}`);
    }

    return response.json();
  }
}
